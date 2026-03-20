import Navbar from "./components/navbar"
import Hero from "./components/Hero"
import InfoSection from "./components/infosection"

export default function App() {
  return (
      <main className="min-h-screen bg-[#f8f5f2]">
        <Navbar />
        <Hero />
          <section id='about'>
        <InfoSection />
          </section>
      </main>
  )
}