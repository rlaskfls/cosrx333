import { publicAsset } from '../lib/publicAsset'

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

export function MapCanvas() {
  return (
    <div
      className="map-canvas"
      role="img"
      aria-label="Map of nearby angel number sightings"
      style={{
        backgroundImage: `url(${publicAsset('img/map-la.png')})`,
      }}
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
  )
}
