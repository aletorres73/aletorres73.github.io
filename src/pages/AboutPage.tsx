import { AboutSection } from '../components/AboutSection'
import { ViewStepper } from '../components/PageTransition'
import { uiCopy } from '../data/uiCopy'

export function AboutPage() {
  return (
    <>
      <AboutSection />
      <ViewStepper
        prev={{ to: '/', label: uiCopy.nav.home }}
        next={{ to: '/proyectos', label: uiCopy.nav.projects }}
      />
    </>
  )
}
