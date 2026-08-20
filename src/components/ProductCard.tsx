import { CAMPAIGN, type Product } from '../data/campaign'

type ProductCardProps = {
  product: Product
  selected: boolean
  onSelect: (id: string) => void
}

export function ProductCard({
  product,
  selected,
  onSelect,
}: ProductCardProps) {
  return (
    <article
      className={`product-card ${product.accent === 'pink' ? 'is-pink' : ''} ${selected ? 'is-selected' : ''} ${product.angelNumber === '666' || product.angelNumber === '888' ? 'has-sheen' : ''}`.trim()}
    >
      <button
        className="product-hit"
        type="button"
        onClick={() => onSelect(product.id)}
        aria-pressed={selected}
      >
        <span className="product-visual">
          <img src={product.image} alt={product.name} />
        </span>
        <strong className="product-number">{product.angelNumber}</strong>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-copy">{product.description}</p>
        <p className="product-label">{product.campaignLabel}</p>
        {product.campaignCopy ? (
          <p className="product-campaign">{product.campaignCopy}</p>
        ) : null}
      </button>
      <a
        className="btn-text"
        href={product.shopUrl ?? CAMPAIGN.siteUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        {product.cta}
        <span aria-hidden="true">→</span>
      </a>
    </article>
  )
}
