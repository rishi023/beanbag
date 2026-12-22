import { BeanCursor } from './components/layout/BeanCursor'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { useLocation } from './lib/router'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { ServicesPage } from './pages/ServicesPage'
import { NotFoundPage, PrivacyPage, TermsPage } from './pages/SimplePages'

const routes: Record<string, () => React.JSX.Element> = {
  '/': HomePage,
  '/services': ServicesPage,
  '/products': ProductsPage,
  '/about': AboutPage,
  '/contact': ContactPage,
  '/privacy': PrivacyPage,
  '/terms': TermsPage,
}

function App() {
  const { pathname } = useLocation()
  const Page = routes[pathname] ?? NotFoundPage

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Page key={pathname} />
      </main>
      <Footer />
      <BeanCursor />
    </>
  )
}

export default App
