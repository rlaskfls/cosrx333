import { publicAsset } from '../lib/publicAsset'

export function SignalBar() {
  return (
    <header className="site-header">
      <a className="header-logo" href="#top" aria-label="COSRX">
        <img src={publicAsset('img/cosrx.webp')} alt="COSRX" />
      </a>
    </header>
  )
}
