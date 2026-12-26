export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'about', label: 'About' },
]

export function categoryPath(category) {
  return category ? '/menu/' + category.slug + '/' : '/menu/'
}

export function branchPath(branch) {
  return '/branches/' + branch.slug + '/'
}

// Native anchors preserve fragment scrolling across static HTML pages.
export function localPath(path) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || '') + path
}

export function linkFor(id, page) {
  if (id === 'menu') return localPath('/menu/')
  if (page === 'home') return '#' + id
  return localPath('/') + (id === 'top' ? '' : '#' + id)
}
