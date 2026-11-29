import { hrefs } from '../lib/router.js'
import { Logo } from './Logo.jsx'

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className='site-footer'>
      <div className='container site-footer__inner'>
        <div className='site-footer__brand'>
          <a className='brand' href={hrefs.home} aria-label='Marginalia, home'>
            <Logo size={26} />
            <span className='brand__name'>Marginalia</span>
          </a>
          <p>Notes, essays and write-ups from the people who publish here.</p>
        </div>
        <nav className='site-footer__nav' aria-label='Footer'>
          <a href={hrefs.home}>Read</a>
          <a href={hrefs.write}>Write</a>
        </nav>
        <p className='site-footer__legal'>
          Built with MongoDB, Express, React and Node. &copy; {YEAR} Marginalia
        </p>
      </div>
    </footer>
  )
}

export default SiteFooter
