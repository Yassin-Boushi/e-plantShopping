import { useState } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { totalItems, totalPrice, selectCartItems, removeItem, updateQuantity } from './CartSlice'
import AboutUs from './AboutUs'
import ProductList from './ProductList'
import CartItem from './CartItem'

function Header() {
  const count = useSelector(totalItems)

  return (
    <nav className="main-nav">
      <div className="nav-left">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/products" className="nav-link">
          Plants
        </NavLink>
      </div>
      <NavLink to="/cart" className="cart-link">
        Cart
        <span className="cart-badge">{count}</span>
      </NavLink>
    </nav>
  )
}

function Home() {
  const navigate = useNavigate()

  return (
    <main className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1>Paradise Nursery</h1>
          <p>
            Paradise Nursery makes it easy to bring lush greenery into your home.
            Browse our hand-selected houseplants, outdoor varieties, and easy-care
            succulents.
          </p>
          <button className="button primary large" onClick={() => navigate('/products')}>
            Get Started
          </button>
        </div>
      </div>
      <div className="landing-about">
        <AboutUs />
      </div>
    </main>
  )
}

function CartPage() {
  const items = useSelector(selectCartItems)
  const total = useSelector(totalPrice)
  const count = useSelector(totalItems)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [checkoutMessage, setCheckoutMessage] = useState(false)

  return (
    <div className="cart-page">
      <header className="cart-header">
        <div>
          <h1>Shopping Cart</h1>
          <p>{count} plants in your cart</p>
        </div>
        <div className="cart-summary">
          <p>Total price</p>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </header>

      <div className="cart-actions-top">
        <button
          className="button"
          onClick={() => {
            setCheckoutMessage(false)
            navigate('/products')
          }}
        >
          Continue Shopping
        </button>
        <button className="button secondary" onClick={() => setCheckoutMessage(true)}>
          Checkout
        </button>
      </div>
      {checkoutMessage && <div className="checkout-note">Coming Soon</div>}

      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty. Add a few plants to get started.</p>
        </div>
      ) : (
        <div className="cart-list">
          {items.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onIncrement={id => dispatch(updateQuantity({ id, quantity: item.quantity + 1 }))}
              onDecrement={id => dispatch(updateQuantity({ id, quantity: item.quantity - 1 }))}
              onDelete={id => dispatch(removeItem(id))}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={
          <>
            <Header />
            <ProductList />
          </>
        } />
        <Route path="/cart" element={
          <>
            <Header />
            <CartItem />
          </>
        } />
      </Routes>
    </div>
  )
}

export default App
