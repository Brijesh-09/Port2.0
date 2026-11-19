import Nav from './components/Nav'
import Hero from './components/Hero'
import Story from './components/Story'
import Now from './components/Now'
import Work from './components/Work'
import About from './components/About'
import Connect from './components/Connect'

export default function App() {
  return (
    <div className="grain">
      <Nav />
      <main>
        <Hero />
        <Story />
        <Now />
        <Work />
        <About />
      </main>
      <Connect />
    </div>
  )
}
