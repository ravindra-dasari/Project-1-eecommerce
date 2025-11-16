import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      // Calculate total WITHOUT reduce / for-of / ++
      let total = 0
      let i = 0

      while (i < cartList.length) {
        const item = cartList[i]
        total += item.price * item.quantity
        i += 1
      }

      return (
        <div className="cart-summary">
          <h1 className="summary-total">Order Total: Rs {total}/-</h1>
          <p className="summary-items">{cartList.length} Items in cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
