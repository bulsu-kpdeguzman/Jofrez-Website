import { sitePath } from './src/data/site.js'

const basePath = process.env.NODE_ENV === 'development' ? '' : sitePath

const config = {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  devIndicators: false,
}

export default config
