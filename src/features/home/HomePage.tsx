import { Hero } from './Hero'
import { StackMarquee } from './StackMarquee'
import { ShowcaseSection } from '../showcase/ShowcaseSection'
import { ServicesSection } from '../services/ServicesSection'
import { ProcessSection } from '../process/ProcessSection'
import { WhyHireMe } from './WhyHireMe'
import { SectionDivider } from '../../shared/ui/SectionDivider'
// import { AboutPreview } from './AboutPreview'
import { FinalCta } from '../../shared/components/FinalCta'

export function HomePage() {
  return (
    <>
      <Hero />
      <StackMarquee />
      <ShowcaseSection />
      <ServicesSection />
      <SectionDivider />
      <WhyHireMe />
      <ProcessSection />
      {/* <AboutPreview /> */}
      <FinalCta />
    </>
  )
}
