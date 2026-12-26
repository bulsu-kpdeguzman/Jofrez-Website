import Navbar from './Navbar'
import Footer from './Footer'
import Chat from './Chat'
import { facebook, phone } from '../data/contact'

export default function SitePage({ page, children }) {
  return (
    <>
      <Navbar orderUrl={facebook} phone={phone} page={page} />
      <main>{children}</main>
      <Footer phone={phone} facebook={facebook} page={page} />
      <Chat />
    </>
  )
}
