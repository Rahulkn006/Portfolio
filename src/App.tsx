
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Capabilities from "./sections/Capabilities";
import Journey from "./sections/Journey";
import SelectedWork from "./sections/SelectedWork";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Journey />
        <SelectedWork />
        <Contact />
      </main>
    </>
  )
}

export default App
