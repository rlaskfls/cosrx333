import { signals } from '../data/campaign'
import { RevealSection } from './RevealSection'

type AngelNumberGridProps = {
  activeNumber: string
  onSelect: (number: string) => void
}

export function AngelNumberGrid({
  activeNumber,
  onSelect,
}: AngelNumberGridProps) {
  return (
    <RevealSection id="library" index="08">
      <p className="kicker">Signal library</p>
      <h2 className="section-title">Collect your signals</h2>
      <div className="signal-grid">
        {signals.map((signal) => (
          <button
            key={signal.number}
            className={`signal-cell ${signal.number === activeNumber ? 'is-active' : ''} ${signal.number === '111' || signal.number === '666' || signal.number === '888' ? 'is-pink' : ''}`.trim()}
            type="button"
            onClick={() => onSelect(signal.number)}
          >
            <strong>{signal.number}</strong>
            <span>{signal.keyword}</span>
          </button>
        ))}
      </div>
    </RevealSection>
  )
}
