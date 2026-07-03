import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from './CartSlice'

const plantData = [
  {
    id: 'p1',
    name: 'Fiddle Leaf Fig',
    price: 34,
    image: 'https://images.unsplash.com/photo-1514498309825-5b7e62b77c1d?auto=format&fit=crop&w=800&q=80',
    category: 'Indoor Plants',
  },
  {
    id: 'p2',
    name: 'Bird of Paradise',
    price: 42,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80',
    category: 'Indoor Plants',
  },
  {
    id: 'p3',
    name: 'Lavender Shrub',
    price: 28,
    image: 'https://images.unsplash.com/photo-1496839242108-76804f97fd14?auto=format&fit=crop&w=800&q=80',
    category: 'Outdoor Plants',
  },
  {
    id: 'p4',
    name: 'Olive Tree',
    price: 55,
    image: 'https://images.unsplash.com/photo-1544213456-bdc8f7b398f4?auto=format&fit=crop&w=800&q=80',
    category: 'Outdoor Plants',
  },
  {
    id: 'p5',
    name: 'Echeveria',
    price: 18,
    image: 'https://images.unsplash.com/photo-1513725633936-267a7e2f8a3a?auto=format&fit=crop&w=800&q=80',
    category: 'Succulents',
  },
  {
    id: 'p6',
    name: 'Haworthia',
    price: 16,
    image: 'https://images.unsplash.com/photo-1483794344563-d27a8d38f0d2?auto=format&fit=crop&w=800&q=80',
    category: 'Succulents',
  },
]

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const addedIds = cartItems.map(item => item.id)
  const [addedToCart, setAddedToCart] = useState({})
  const categories = ['Indoor Plants', 'Outdoor Plants', 'Succulents']

  return (
    <div className="products-page">
      <header className="product-hero">
        <div>
          <p className="eyebrow">Discover Your Perfect Plant</p>
          <h1>Our Plant Collection</h1>
          <p className="subtitle">
            Choose from premium indoor, outdoor, and succulent varieties that fit your
            lifestyle and space.
          </p>
        </div>
      </header>

      {categories.map(category => (
        <section key={category} className="category-section">
          <div className="category-header">
            <h2>{category}</h2>
          </div>
          <div className="product-grid">
            {plantData
              .filter(plant => plant.category === category)
              .map(plant => {
                const inCart = addedIds.includes(plant.id)
                const itemAdded = addedToCart[plant.id] || inCart
                return (
                  <article key={plant.id} className="product-card">
                    <img src={plant.image} alt={plant.name} />
                    <div className="product-content">
                      <h3>{plant.name}</h3>
                      <p className="price">${plant.price.toFixed(2)}</p>
                      <button
                        className="button primary"
                        onClick={() => {
                          dispatch(addItem(plant))
                          setAddedToCart(prev => ({ ...prev, [plant.id]: true }))
                        }}
                        disabled={itemAdded}
                      >
                        {itemAdded ? 'Added' : 'Add to Cart'}
                      </button>
                    </div>
                  </article>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}

export default ProductList
