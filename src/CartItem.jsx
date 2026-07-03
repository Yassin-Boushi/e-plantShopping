function CartItem({ item, onIncrement, onDecrement, onDelete }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-image" />
      <div className="cart-details">
        <h3>{item.name}</h3>
        <p>Unit Price: ${item.price.toFixed(2)}</p>
        <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="cart-actions">
        <div className="quantity-control">
          <button onClick={() => onDecrement(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onIncrement(item.id)}>+</button>
        </div>
        <button className="button danger" onClick={() => onDelete(item.id)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default CartItem
