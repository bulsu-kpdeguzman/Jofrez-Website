import { copyFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Next 16.5 on Windows exports nested segment files, while the client requests
// dot-separated filenames. Keep the originals and supply any missing flat files.
for (const entry of readdirSync('out', { recursive: true, withFileTypes: true })) {
  if (!entry.isDirectory() || !entry.name.startsWith('__next.')) continue
  const folder = join(entry.parentPath, entry.name)
  for (const file of readdirSync(folder, { recursive: true })) {
    if (!file.endsWith('.txt')) continue
    const target = join(entry.parentPath, entry.name + '.' + file.replace(/[\\/]/g, '.'))
    if (!existsSync(target)) copyFileSync(join(folder, file), target)
  }
}
