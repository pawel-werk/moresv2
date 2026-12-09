import { useHashRoute } from './hooks/useHashRoute'
import { HomePage } from './components/HomePage'
import { GalleryPage } from './components/GalleryPage'
import { CatalogPage } from './components/CatalogPage'
import { CncPage } from './components/CncPage'
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage'
import { TopBar } from './components/TopBar'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Contact } from './components/Contact'

function App() {
  const { path } = useHashRoute()

  const renderPage = () => {
    switch (path) {
      case 'galeria':
        return <GalleryPage />
      case 'katalog':
        return <CatalogPage />
      case 'cnc':
        return <CncPage />
      case 'polityka-prywatnosci':
        return <PrivacyPolicyPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-surface focus:text-copper"
      >
        Przejdź do treści
      </a>
      <TopBar />
      <Navbar />
      <main id="main-content" className="flex-grow flex flex-col">
        {renderPage()}
      </main>
      
      {/* 
        Globalna sekcja kontaktu.
        Jeśli aktualny path to 'cnc', ukrywamy możliwość pobierania excela 
      */}
      <Contact hideFileDownload={path === 'cnc'} />
      
      <Footer />
    </div>
  )
}

export default App