import { ContactSection } from '../components/ContactSection'
import { ViewStepper } from '../components/PageTransition'
import { uiCopy } from '../data/uiCopy'

export function ContactPage() {
  return (
    <>
      <ContactSection />
      <ViewStepper
        prev={{ to: '/servicios', label: uiCopy.nav.services }}
        next={{ to: '/', label: uiCopy.nav.home }}
      />
    </>
  )
}
