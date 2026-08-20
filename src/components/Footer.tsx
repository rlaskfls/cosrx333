import { CAMPAIGN } from '../data/campaign'

type FooterProps = {
  number: string
}

export function Footer({ number }: FooterProps) {
  return (
    <footer className="site-footer">
      <img className="footer-logo" src="/img/cosrx.webp" alt="COSRX" />
      <p className="footer-slogan">{CAMPAIGN.slogan}</p>
      <p className="fine-print">
        {CAMPAIGN.labLabel} · Signal {number} · Peptide ritual series
      </p>
      <p className="fine-print">
        Angel numbers are campaign storytelling, not scientific or religious
        claims.
      </p>
    </footer>
  )
}
