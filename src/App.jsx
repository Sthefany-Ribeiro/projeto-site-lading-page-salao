import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'


function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Hero />
        <Services />
      </main>
    </>
  )
}

export default App