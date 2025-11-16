import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  // ⭐ FEATURE 1: Add item OR increase qty if item already present
  addCartItem = product => {
    this.setState(prevState => {
      const {cartList} = prevState
      const productExists = cartList.find(each => each.id === product.id)

      if (productExists !== undefined) {
        return {
          cartList: cartList.map(each =>
            each.id === product.id
              ? {...each, quantity: each.quantity + product.quantity}
              : each,
          ),
        }
      }
      return {
        cartList: [...cartList, product],
      }
    })
  }

  // ⭐ FEATURE 4: Remove a single product
  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(each => each.id !== id),
    }))
  }

  // ⭐ FEATURE 5: Remove all items
  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  // ⭐ FEATURE 3A: Increase quantity
  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(each =>
        each.id === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    }))
  }

  // ⭐ FEATURE 3B: Decrease quantity / Remove if qty reaches 1
  decrementCartItemQuantity = id => {
    this.setState(prevState => {
      const selected = prevState.cartList.find(each => each.id === id)

      if (selected.quantity === 1) {
        return {
          cartList: prevState.cartList.filter(each => each.id !== id),
        }
      }

      return {
        cartList: prevState.cartList.map(each =>
          each.id === id ? {...each, quantity: each.quantity - 1} : each,
        ),
      }
    })
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
