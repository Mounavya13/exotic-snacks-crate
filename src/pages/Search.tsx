import { ArrowUpRight, Search as SearchIcon } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { categories, searchProducts } from '../data/catalog'
import { LivingMascot } from '../components/LivingMascot'
import { ProductCard } from '../components/ProductCard'

function SearchResults({ search, update }: { search: string; update: (query: string) => void }) {
  const [query, setQuery] = useState(search)
  const [limit, setLimit] = useState(20)
  const products = search ? searchProducts(search) : []
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); update(query.trim()) }
  return <>
    <section className="inner-hero"><div className="shell">
      <p className="eyebrow"><SearchIcon size={17} /> Product search</p>
      <h1 className="display inner-title">Find your snacks.</h1>
      <form className="search-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="search-page-query">Search catalog</label>
        <input id="search-page-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Fanta, Pocky, or chips" />
        <button className="button button--cyan" type="submit"><SearchIcon size={18} /> Search</button>
      </form>
    </div></section>
    <section className="inner-content"><div className="shell">
      {!search ? <div className="suggestion-categories">{categories.map((category) =>
        <Link key={category.id} to={`/collections/${category.id}`}>{category.name}</Link>,
      )}</div> : <>
        <p className="result-count" role="status">{products.length ? `${products.length} results for “${search}”` : `No products match “${search}”.`}</p>
        {products.length === 0 ? <div className="store-status status-empty-wrap">
          <LivingMascot pose="empty" size="lg" />
          <div>
            <h2>Nothing in this crate yet.</h2>
            <p>Try another snack name or explore our international collections below.</p>
            <div className="suggestion-categories">{categories.map((category) =>
              <Link key={category.id} to={`/collections/${category.id}`}>{category.name}</Link>,
            )}</div>
            <Link className="button button--ink" to="/collections">Explore collections <ArrowUpRight size={17} /></Link>
          </div>
        </div> : <>
          <div className="product-grid">{products.slice(0, limit).map((product) => <ProductCard key={product.slug} product={product} />)}</div>
          {products.length > limit && <button type="button" className="button button--outline grid-more" onClick={() => setLimit(limit + 20)}>Show more results</button>}
        </>}
      </>}
    </div></section>
  </>
}

export default function Search() {
  const [parameters, setParameters] = useSearchParams()
  const query = (parameters.get('q') ?? '').trim()
  return <SearchResults key={query} search={query} update={(next) => setParameters(next ? { q: next } : {})} />
}
