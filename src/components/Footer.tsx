import { CAMPAIGN } from '../data/campaign'
import { publicAsset } from '../lib/publicAsset'

export function Footer() {
  return (
    <footer className="site-footer">
      <img
        className="footer-logo"
        src={publicAsset('img/cosrx.webp')}
        alt="COSRX"
      />
      <p className="footer-slogan">{CAMPAIGN.slogan}</p>
      <p className="fine-print">{CAMPAIGN.labLabel}</p>
      <p className="fine-print footer-address">
        5F West Centerfield, 231, Teheran-ro, Gangnam-gu, Seoul, 06142,
        Republic of Korea
      </p>
      <p className="fine-print">
        Angel numbers are campaign storytelling, not scientific or religious
        claims.
      </p>
    </footer>
  )
}
