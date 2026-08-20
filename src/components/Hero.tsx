import { CAMPAIGN } from '../data/campaign'
import { Specimen } from './Specimen'

type HeroProps = {
  number: string
  onClaim: () => void
}

function QrMotif() {
  const cells = [
    1, 1, 1, 0, 1,
    1, 0, 1, 0, 1,
    1, 1, 1, 1, 0,
    0, 1, 0, 1, 1,
    1, 0, 1, 1, 1,
  ]

  return (
    <div className="qr-motif" aria-hidden="true">
      {cells.map((on, index) => (
        <span key={index} className={on ? 'on' : ''} />
      ))}
    </div>
  )
}

export function Hero({ number, onClaim }: HeroProps) {
  return (
    <header className="hero">
      <div className="hero-meta">
        <span className="kicker">01 / Entry</span>
        <span className="meta-dot" aria-hidden="true" />
        <span className="kicker">{CAMPAIGN.name}</span>
      </div>

      <p className="signal-chip">
        <span className="live-dot" aria-hidden="true" />
        Signal detected
      </p>

      <h1 className="hero-title">
        This is
        <br />
        meant for you.
      </h1>

      <p className="hero-support">You found a signal. Follow it.</p>

      <Specimen className="hero-specimen">
        <div className="hero-specimen-top">
          <span className="kicker">Detected number</span>
          <QrMotif />
        </div>
        <p className="hero-number">{number}</p>
      </Specimen>

      <p className="hero-explain">
        Angel numbers are repeating numbers people read as signs of timing and
        intention. Here, your number starts a COSRX ritual.
      </p>

      <button className="btn hero-cta" type="button" onClick={onClaim}>
        Claim your first product
        <span aria-hidden="true">→</span>
      </button>

      <a className="scroll-cue" href="#about">
        Scroll to learn more
        <span aria-hidden="true">↓</span>
      </a>
    </header>
  )
}
