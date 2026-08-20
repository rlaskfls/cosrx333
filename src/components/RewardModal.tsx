import { useEffect, useState } from 'react'
import { CAMPAIGN } from '../data/campaign'
import { Modal } from './Modal'

type RewardModalProps = {
  open: boolean
  number: string
  onClose: () => void
}

export function RewardModal({ open, number, onClose }: RewardModalProps) {
  const [claimed, setClaimed] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) {
      setClaimed(false)
      setCopied(false)
    }
  }, [open])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(CAMPAIGN.discountCode)
    } catch {
      const field = document.createElement('textarea')
      field.value = CAMPAIGN.discountCode
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.left = '-9999px'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      field.remove()
    }
    setCopied(true)
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="reward-title">
      <p className="kicker">COSRX League</p>
      <h2 id="reward-title" className="modal-title">
        {claimed ? 'You earned your reward!' : 'Signal confirmed'}
      </h2>
      <p className="body-copy">
        {claimed
          ? `Your ${number} signal is on file.`
          : `Your ${number} signal has been registered.`}
      </p>
      <p
        className={`body-copy${claimed ? ' is-reserved' : ''}`}
        aria-hidden={claimed}
      >
        Unlock your first product!
      </p>
      <div className="reward-cta-slot">
        {!claimed ? (
          <button className="btn" type="button" onClick={() => setClaimed(true)}>
            Claim reward
          </button>
        ) : (
          <div className="reward-code-wrap">
            {copied ? (
              <p className="copied-toast" role="status">
                Copied to clipboard
              </p>
            ) : null}
            <button
              className="reward-code"
              type="button"
              onClick={copyCode}
              aria-label={`Copy discount code ${CAMPAIGN.discountCode}`}
            >
              {CAMPAIGN.discountCode}
            </button>
          </div>
        )}
      </div>
      <p className="fine-print">
        Demo only. Fulfillment would run through the official campaign.
      </p>
    </Modal>
  )
}
