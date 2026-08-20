import { RevealSection } from './RevealSection'

const pins = [
  { number: '111', left: '18%', top: '24%', place: 'Station plaza' },
  { number: '222', left: '62%', top: '18%', place: 'Cafe street' },
  { number: '333', left: '44%', top: '36%', place: 'Campus walk' },
  { number: '444', left: '76%', top: '42%', place: 'Park gate' },
  { number: '555', left: '28%', top: '58%', place: 'Market lane' },
  { number: '666', left: '58%', top: '64%', place: 'Bookstore' },
  { number: '777', left: '16%', top: '78%', place: 'River path' },
  { number: '888', left: '72%', top: '76%', place: 'Gallery corner' },
]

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
      </a>
      <div
        className="map-canvas"
        role="img"
        aria-label="Map of nearby angel number sightings"
      >
        <span className="map-you" style={{ left: '48%', top: '50%' }}>
          <span className="map-you-dot" aria-hidden="true" />
          You
        </span>
        {pins.map((pin) => (
          <span
            key={pin.number}
            className="map-pin"
            style={{ left: pin.left, top: pin.top }}
          >
            <span className="map-heart" aria-hidden="true" />
            <span className="map-pin-label">
              {pin.number}
              <em>{pin.place}</em>
            </span>
          </span>
        ))}
      </div>
    </RevealSection>
  )
}
