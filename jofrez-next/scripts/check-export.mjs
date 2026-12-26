import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import categories from '../src/data/menu.json' with { type: 'json' }
import { branches } from '../src/data/branches.js'
import { branchPath, categoryPath } from '../src/data/navigation.js'

const read = path => readFileSync('out' + path, 'utf8')
const sitemap = read('/sitemap.xml')
const site = read('/robots.txt').match(/Sitemap: (.*)\/sitemap\.xml/)[1]
const prefix = new URL(site + '/').pathname
const routes = new Map([
  ['/', []],
  ['/menu/', categories.flatMap(group => group.items)],
  ...categories.map(group => [categoryPath(group), group.items]),
  ...branches.map(branch => [branchPath(branch), []]),
])
const titles = new Set()
assert.ok(existsSync('out/.nojekyll'))
for (const [path, dishes] of routes) {
  const raw = read(path + 'index.html')
  const html = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title), 'Missing or repeated title on ' + path)
  titles.add(title)
  assert.ok(html.includes('<link rel="canonical" href="' + site + path + '"'), path)
  assert.ok(sitemap.includes('<loc>' + site + path + '</loc>'), path)
  assert.match(html, /<meta name="description" content="[^"]+"/)
  assert.equal(html.match(/<h1\b/g)?.length, 1, path)
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)[1]
  assert.ok(image.startsWith(site + '/') && existsSync('out' + image.slice(site.length)), image)
  const resources = html.replace(/<link rel="preconnect"[^>]*>/g, '')
  for (const [, link] of resources.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const file = link.split(/[?#]/)[0]
    assert.ok(file.startsWith(prefix), link)
    assert.ok(existsSync('out/' + file.slice(prefix.length) + (file.endsWith('/') ? 'index.html' : '')), link)
  }
  const names = [...html.matchAll(/class="dish-info"><strong>([^<]+)<\/strong>/g)]
    .map(match => match[1].replaceAll('&amp;', '&'))
  assert.deepEqual(names, dishes, 'Static dishes on ' + path)
  const locations = branches.filter(branch => path === '/' || path === branchPath(branch))
  if (locations.length) {
    const graph = JSON.parse(raw.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
    assert.equal(graph.length, locations.length)
    for (const branch of locations) {
      assert.ok(html.includes(branch.address))
      assert.ok(graph.some(item => item['@type'] === 'Restaurant' && item.url === site + branchPath(branch)))
    }
  }
}
console.log('Verified static content and SEO for ' + routes.size + ' pages at ' + site)
