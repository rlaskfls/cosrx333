import { products } from '../data/campaign'
import { ProductCard } from './ProductCard'
import { RevealSection } from './RevealSection'

type ProductLineupProps = {
  selectedId: string | null
  onSelect: (id: string) => void
  onDiscover: (number: string) => void
}

export function ProductLineup({
  selectedId,
  onSelect,
  onDiscover,
}: ProductLineupProps) {
  return (
    <RevealSection id="products" index="04">
      <p className="kicker">The COSRX peptide line</p>
      <h2 className="section-title">Three signals. Three steps.</h2>
      <p className="body-copy">
        Your number unlocks one of three peptide steps.
      </p>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            selected={selectedId === product.id}
            onSelect={onSelect}
            onDiscover={onDiscover}
          />
        ))}
      </div>
    </RevealSection>
  )
}
