import {
  CAMPAIGN,
  getProduct,
  getSignal,
} from '../data/campaign'
import { Modal } from './Modal'

type AngelNumberModalProps = {
  number: string | null
  onClose: () => void
  onGuidedMap: () => void
}

export function AngelNumberModal({
  number,
  onClose,
  onGuidedMap,
}: AngelNumberModalProps) {
  const signal = number ? getSignal(number) : undefined
  const product = signal?.productId ? getProduct(signal.productId) : undefined

  return (
    <Modal
      open={Boolean(signal)}
      onClose={onClose}
      labelledBy="angel-title"
    >
      {signal ? (
        <>
          <p className="modal-number">{signal.number}</p>
          <h2 id="angel-title" className="modal-title">
            {signal.keyword}
          </h2>
          <p className="signal-phrase">{signal.phrase}</p>
          <p className="affirmation">“{signal.affirmation}”</p>
          {product ? (
            <>
              <img className="modal-product" src={product.image} alt={product.name} />
              <p className="body-copy modal-step">
                Associated step: <strong>{product.name}</strong>
              </p>
            </>
          ) : null}
          <div className="modal-actions">
            {product ? (
              <a
                className="btn"
                href={product.shopUrl ?? CAMPAIGN.siteUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                Go to shop
              </a>
            ) : (
              <button className="btn" type="button" onClick={onGuidedMap}>
                Continue your signal
              </button>
            )}
          </div>
          <p className="fine-print">
            Campaign storytelling, not a scientific or spiritual claim.
          </p>
        </>
      ) : null}
    </Modal>
  )
}
