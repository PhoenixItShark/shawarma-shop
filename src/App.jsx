import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuCard from './components/MenuCard'
import Features from './components/Features'
import OrderCustomizer from './components/OrderCustomizer'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-charcoal-900">
      <Navbar />
      <Hero />
      <MenuCard />
      <Features />
      <OrderCustomizer />
      <Footer />
    </div>
  )
}

export default App
