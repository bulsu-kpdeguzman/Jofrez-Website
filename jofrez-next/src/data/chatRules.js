import { categoryPath, localPath } from './navigation.js'
import categories from './menu.json' with { type: 'json' }
import { branches, directionsUrl } from './branches.js'
import { facebook, phone, phoneLabel } from './contact.js'
import { normalize } from './normalize.js'

const contact = [
  { label: 'Message on Facebook', href: facebook },
  { label: 'Call ' + phoneLabel, href: phone },
]
const fullMenu = { label: 'View full menu', href: localPath('/menu/') }
const dishes = categories.flatMap(group => group.items.map(name => ({
  name, key: normalize(name), group,
})))

function menuReply(text) {
  const category = categories.find(group => normalize(group.name) === text)
  if (category) {
    return {
      text: category.name + (category.serves ? ' · Serves ' + category.serves : '')
        + '\n' + category.items.slice(0, 3).join(', ') + (category.items.length > 3 ? ' and more.' : '.'),
      links: [{ label: 'See ' + category.name, href: localPath(categoryPath(category)) }],
    }
  }

  // Keep unknown food words in the query so "chicken pizza" cannot match all chicken.
  const query = text.replace(/\b(do|you|have|what|is|are|there|any|your|the|a|an|can|i|get|please|show|me|sell|serve|on|menu|available|today|now|dishes|options|food|may|meron|mayroon|po|ba|pa|bang|kayong|kayo|nyo|niyo|ng|ang|sa|ano|mga|patingin|gusto|ko|naman|ito|jofrez)\b/g, ' ')
    .replace(/\s+/g, ' ').trim()
  if (!query) return null
  const exact = dishes.find(dish => dish.key === query)
  const terms = query.split(' ')
  const matches = exact ? [exact] : dishes.filter(dish =>
    terms.every(term => dish.key.split(' ').includes(term)))
  if (!matches.length) return null
  const textReply = exact
    ? exact.name + ' is on our ' + exact.group.name + ' menu.'
      + (exact.group.serves ? ' It serves ' + exact.group.serves + '.' : '')
    : 'On the menu we have ' + matches.slice(0, 3).map(d => d.name).join(', ')
      + (matches.length > 3 ? ' and more.' : '.')
  return {
    text: textReply + ' Please check with the team for today’s availability.',
    links: [{ label: 'See on menu', href: localPath('/menu/?q=') + encodeURIComponent(query) }, contact[0]],
  }
}

function branchReply(text, hours) {
  const [navotas, langaray] = branches
  const selected = []
  if (/\b(navotas|lapu lapu)\b/.test(text)) selected.push(navotas)
  if (/\b(langaray|caloocan|foodhub)\b/.test(text)) selected.push(langaray)
  const locations = selected.length ? selected : branches
  if (hours) {
    return {
      text: locations.map(branch => branch === navotas
        ? 'Navotas — ' + navotas.details
        : 'Please contact the team to confirm Langaray’s hours.').join('\n\n'),
      links: locations.includes(langaray) ? contact : [{ label: 'Navotas directions', href: directionsUrl(navotas) }],
    }
  }
  return {
    text: locations.map(branch => branch.name + ' — ' + branch.address + '.'
      + (locations.length === 1 ? '\n' + branch.details : '')).join('\n\n'),
    links: locations.map(branch => ({ label: branch.name + ' directions', href: directionsUrl(branch) })),
  }
}

export function answerQuestion(question) {
  const text = normalize(question)
  if (/\b(allerg\w*|ingredients?|contains?|gluten|peanuts?|nuts?|vegan|vegetarian|halal|safe|dairy|sangkap)\b/.test(text)) {
    return { text: 'Please ask the kitchen directly about ingredients, allergies or dietary needs before ordering.', links: contact }
  }
  if (/\b(prices?|pricing|how much|costs?|magkano|mag kano|hm|presyo|pricelist|budget)\b/.test(text)) {
    return { text: 'Please message or call Jofrez for current prices. Mention the dish and branch you’re asking about.', links: contact }
  }
  if (/\b(deliver\w*|padeliver|pa deliver|grab\w*|food ?panda|payments?|gcash|reserv\w*|booking|catering|parking|discounts?|promos?)\b/.test(text)) {
    return { text: 'The team can confirm that for your branch. Please contact Jofrez directly.', links: contact }
  }
  if (/\b(hours?|open\w*|clos\w*|schedule|24 7|oras|bukas|sarado|nagbubukas|hanggang|anong time|what time)\b/.test(text)) {
    return branchReply(text, true)
  }
  if (/\b(contact|phone|number|mobile|call|telephone|tel|facebook|fb|messenger|tawag|human|agent|staff)\b/.test(text)) {
    return { text: 'You can reach Jofrez by phone or through our Facebook page.', links: contact }
  }
  if (/\b(orders?|ordering|umorder|magorder|oorder|take ?out|pick ?up|dine in)\b/.test(text) && !text.includes('short order')) {
    return { text: 'Message Jofrez on Facebook or call with your branch, dishes and quantities. The team will confirm your order. This chat can’t place orders.', links: contact }
  }
  if (/\b(where|locations?|located|branches|branch|address|maps?|directions?|saan|san|nasaan|loc|paano pumunta)\b/.test(text)) {
    return branchReply(text, false)
  }
  const dish = menuReply(text)
  if (dish) return dish
  if (/\b(menu|foods?|dishes|pagkain|ulam|kain)\b/.test(text)) {
    return { text: 'Browse our menu or type a dish like “sisig” or “bulalo” to find it here.', links: [fullMenu] }
  }
  if (/^(navotas|langaray|caloocan|lapu lapu|foodhub)( po)?$/.test(text)) return branchReply(text, false)
  if (/^(hi|hello|hey|kumusta|kamusta|good (morning|afternoon|evening))( po)?$/.test(text)) {
    return { text: 'Hello po! Ask me about a dish, our branches, opening hours or how to order.' }
  }
  if (/^(thanks|thank you|salamat|maraming salamat)( po)?$/.test(text)) {
    return { text: 'You’re welcome! See you at Jofrez.' }
  }
  return { text: 'I’m not sure about that. Try a dish name or choose a topic below. For anything else, please ask the Jofrez team.', links: contact }
}
