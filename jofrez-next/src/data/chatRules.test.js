import test from 'node:test'
import assert from 'node:assert/strict'
import { answerQuestion } from './chatRules.js'
import categories from './menu.json' with { type: 'json' }
import { facebook, phone } from './contact.js'

test('all dish names produce a menu link, even with punctuation', () => {
  for (const { items } of categories) {
    for (const dish of items) {
      const reply = answerQuestion(dish)
      assert.ok(reply.text.includes(dish), dish)
      assert.match(reply.links[0].href, /^\/menu\/\?q=/, dish)
    }
  }
})

test('finds menu matches in English and Taglish without inventing a dish', () => {
  for (const query of ['May sisig po ba kayo?', 'Do you have sisig?']) {
    const reply = answerQuestion(query)
    assert.match(reply.text, /Sizzling Pork Sisig/)
    assert.equal(reply.links[0].href, '/menu/?q=sisig')
  }
  assert.match(answerQuestion('May chicken pizza kayo?').text, /not sure/)
  assert.match(answerQuestion('Do you have bulalo?').text, /serves 2 to 3/)
})

test('branch questions distinguish verified hours and directions', () => {
  assert.match(answerQuestion('Open ba sa Navotas?').text, /24\/7/)
  assert.doesNotMatch(answerQuestion('Langaray hours?').text, /24\/7/)
  assert.match(answerQuestion('Langaray hours?').text, /confirm/)
  assert.equal(answerQuestion('Saan kayo?').links.length, 2)
  const reply = answerQuestion('Where is your Caloocan branch?')
  assert.equal(reply.links.length, 1)
  assert.match(reply.text, /FoodHub Langaray/)
})

test('hands off business questions to staff, including unknown requests', () => {
  for (const question of ['Magkano ang papaitan?', 'How much is sisig?', 'How to order',
    'Delivery to Caloocan?', 'Does kare-kare contain peanuts?', 'Is parking available?', 'xyz']) {
    const reply = answerQuestion(question)
    assert.deepEqual(reply.links.map(link => link.href), [facebook, phone], question)
    assert.doesNotMatch(reply.text, /₱/)
  }
})
