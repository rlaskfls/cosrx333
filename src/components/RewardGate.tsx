import { claimSteps, products } from '../data/campaign'
import { RevealSection } from './RevealSection'
import { Specimen } from './Specimen'

type RewardGateProps = {
  onClaim: () => void
}

export function RewardGate({ onClaim }: RewardGateProps) {
  return (
    <RevealSection id="reward" index="06">
      <p className="kicker">Entry reward</p>
      <h2 className="section-title">Your first signal is waiting.</h2>
      <p className="body-copy">
        Your first COSRX product starts the Manifestation League.
      </p>
      <div className="reward-products" aria-hidden="true">
        {products.map((product) => (
          <img key={product.id} src={product.image} alt="" />
        ))}
      </div>
      <Specimen className="claim-box">
        <ol>
          {claimSteps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {step}
            </li>
          ))}
        </ol>
      </Specimen>
      <button className="btn" type="button" onClick={onClaim}>
        Claim your first product
        <span aria-hidden="true">→</span>
      </button>
    </RevealSection>
  )
}
