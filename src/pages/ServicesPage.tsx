import { ServicesSection } from '../components/ServicesSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import { ViewStepper } from '../components/PageTransition'
import { uiCopy } from '../data/uiCopy'

export function ServicesPage() {
  return (
    <>
      <ServicesSection />
      <TestimonialsSection />
      <ViewStepper
        prev={{ to: '/proyectos', label: uiCopy.nav.projects }}
        next={{ to: '/contacto', label: uiCopy.nav.contact }}
      />
    </>
  )
}
