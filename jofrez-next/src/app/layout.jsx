import '@fontsource-variable/inter'
import '../index.css'
import '../App.css'
import { localPath } from '../data/navigation'
import { site } from '../data/site'

export const metadata = {
  metadataBase: new URL(site + '/'),
  icons: { icon: localPath('/favicon.png') },
}

export const viewport = { interactiveWidget: 'resizes-content', themeColor: '#9cc257' }

export default function RootLayout({ children }) {
  return (
    <html lang="en-PH" data-scroll-behavior="smooth">
      <body id="top">{children}</body>
    </html>
  )
}
