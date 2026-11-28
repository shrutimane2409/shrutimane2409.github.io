import { useState } from 'react'
import { Loader } from './components/Loader'
import { CustomCursor } from './components/CustomCursor'
import { BackgroundFX } from './components/BackgroundFX'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { AboutMe } from './sections/AboutMe'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { OpenSource } from './sections/OpenSource'
import { Stack } from './sections/Stack'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <BackgroundFX />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <AboutMe />
        <About />
        <Projects />
        <OpenSource />
        <Stack />
        <Experience />
        <Contact />
      </main>
    </>
  )
}

export default App
