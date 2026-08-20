import { CAMPAIGN } from '../data/campaign'
import { RevealSection } from './RevealSection'

export function CosrxIntro() {
  return (
    <RevealSection id="about" index="02">
      <p className="kicker">{CAMPAIGN.labLabel}</p>
      <h2 className="section-title">What is COSRX?</h2>
      <p className="body-copy">
        COSRX is a Korean skincare brand with simple, purposeful formulas. Build
        a routine around what your skin needs.
      </p>
      <a
        className="btn-text about-cta"
        href={CAMPAIGN.siteUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        Visit COSRX
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
