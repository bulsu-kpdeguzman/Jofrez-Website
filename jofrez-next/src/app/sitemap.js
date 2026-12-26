import { site } from '../data/site'
import { branches } from '../data/branches'
import { branchPath, categoryPath } from '../data/navigation'
import categories from '../data/menu.json'

export const dynamic = 'force-static'

export default function sitemap() {
  return ['/', '/menu/', ...categories.map(categoryPath), ...branches.map(branchPath)]
    .map(path => ({ url: site + path }))
}
