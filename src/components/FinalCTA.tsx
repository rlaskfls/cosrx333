import { CAMPAIGN } from '../data/campaign'
import { RevealSection } from './RevealSection'

export function FinalCTA() {
  return (
    <RevealSection id="start" index="09" className="final-cta">
      <h2 className="final-title">{CAMPAIGN.slogan}</h2>
      <p className="hero-support">You found the signal. Now follow it.</p>
      <a className="btn" href="#milestone-pyramid">
        Enter the COSRX League
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
