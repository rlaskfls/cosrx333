import { CAMPAIGN } from '../data/campaign'
import { RevealSection } from './RevealSection'

const PLACEHOLDERS = 12

export function SightingsGallery() {
  return (
    <RevealSection id="sightings" index="01" showRail={false}>
      <p className="kicker">Community gallery</p>
      <h2 className="section-title">Angel number sightings</h2>
      <p className="body-copy">
        A shared wall of angel numbers people found around the city. Upload your
        sighting on Instagram with the hashtag{' '}
        <strong className="sightings-hashtag">{CAMPAIGN.hashtags.primary}</strong> to
        be featured.
      </p>
      <a className="btn sightings-back" href="#top">
        Back to campaign
      </a>
      <div className="sightings-grid">
        {Array.from({ length: PLACEHOLDERS }, (_, index) => (
          <div
            key={index}
            className="sighting-slot"
            aria-hidden="true"
          />
        ))}
      </div>
    </RevealSection>
  )
}
