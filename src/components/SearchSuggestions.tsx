import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { categories, searchProducts } from '../data/catalog'

export function SearchSuggestions({ query, onSelect }: { query: string; onSelect: () => void }) {
  const search = query.trim()
  const suggestions = search ? searchProducts(search).slice(0, 5) : []
  return <div className="search-suggestions" aria-live="polite">
    {search ? (
      suggestions.length ? <ul>{suggestions.map((product) => <li key={product.slug}>
        <Link to={`/products/${product.slug}`} onClick={onSelect}>{product.name}<ArrowUpRight size={16} /></Link>
      </li>)}</ul> : <p>No products match “{search}”.</p>
    ) : <>
      <p className="eyebrow">Browse a collection</p>
      <div className="suggestion-categories">{categories.map((category) =>
        <Link key={category.id} to={`/collections/${category.id}`} onClick={onSelect}>{category.name}</Link>,
      )}</div>
    </>}
  </div>
}
