import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import sirv from 'sirv'

// Mirror the path embedded by Next in the built files, including custom domains.
const html = readFileSync('out/index.html', 'utf8')
const base = new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]).pathname
const serve = sirv('out', { dev: true, extensions: ['html'] })
const port = Number(process.env.PORT || 3000)

createServer((req, res) => {
  if (req.url === '/' && base !== '/') {
    res.writeHead(302, { Location: base })
    return res.end()
  }
  if (!req.url.startsWith(base)) {
    res.writeHead(404)
    return res.end()
  }
  req.url = req.url.slice(base.length - 1)
  serve(req, res)
}).listen(port, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:' + port + base))
