import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import Differentials from './components/Differentials/Differentials'


function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Hero />
        <Services />
        <Differentials />
      </main>
    </>
  )
}

export default App