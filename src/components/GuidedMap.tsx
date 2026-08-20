import { MapCanvas } from './MapCanvas'
import { RevealSection } from './RevealSection'

export function GuidedMap() {
  return (
    <RevealSection id="guided-map" index="01" showRail={false}>
      <p className="kicker">Find other signals</p>
      <h2 className="section-title">Guided Map</h2>
      <p className="body-copy">
        Hearts mark places people have spotted angel numbers and COSRX QR codes
        around the city. Follow a pin and see what finds you.
      </p>
      <a className="btn sightings-back" href="#top">
        Back to campaign
        <span aria-hidden="true">→</span>
      </a>
      <MapCanvas />
    </RevealSection>
  )
}
