import { CAMPAIGN } from '../data/campaign'
import { RevealSection } from './RevealSection'

export function FinalCTA() {
  return (
    <RevealSection id="start" index="10" className="final-cta">
      <h2 className="final-title">{CAMPAIGN.slogan}</h2>
      <p className="hero-support">You found the signal. Now follow it.</p>
      <a
        className="btn"
        href="https://forms.gle/xvBTBkFWHxeWJk3S8"
        target="_blank"
        rel="noreferrer noopener"
      >
        Enter the COSRX League
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
