import { MapCanvas } from './MapCanvas'
import { RevealSection } from './RevealSection'

export function SightMoreSignals() {
  return (
    <RevealSection id="map" index="09">
      <p className="kicker">Guided map</p>
      <h2 className="section-title">Sight more signals</h2>
      <p className="body-copy">
        Hearts mark places people have spotted angel numbers and COSRX QR codes
        around the city.
      </p>
      <MapCanvas />
      <a className="btn slogan-share" href="#guided-map">
        View the map
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
