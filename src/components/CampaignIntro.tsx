import { CAMPAIGN } from '../data/campaign'
import { publicAsset } from '../lib/publicAsset'
import { RevealSection } from './RevealSection'

export function CampaignIntro() {
  return (
    <RevealSection id="campaign" index="03">
      <p className="kicker">The campaign</p>
      <h2 className="section-title">Your sign. Your routine.</h2>
      <p className="body-copy">
        The Manifestation League turns angel numbers into skincare signals. Find
        angel numbers with the COSRX QR code around your city, scan it, and
        enter our league.
      </p>
      <blockquote className="slogan-block">
        <img
          className="slogan-image"
          src={publicAsset('img/campaign.png')}
          alt={CAMPAIGN.slogan}
        />
        <cite>Sometimes a routine starts with a sign.</cite>
      </blockquote>
      <button
        className="btn slogan-share"
        type="button"
        onClick={() => {
          window.location.hash = 'sightings'
        }}
      >
        Share your sightings
        <span aria-hidden="true">→</span>
      </button>
    </RevealSection>
  )
}
