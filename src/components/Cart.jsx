// src/components/Cart.jsx
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import './Cart.css'; // Ahora este archivo sí existe

const Cart = () => {
  const { cart, clearCart, totalQuantity, total } = useContext(CartContext);

  if (totalQuantity === 0) {
    return (
      <div className="Cart-empty">
        <h1>No hay items en el carrito</h1>
        <Link to='/' className="Option">Ver Productos</Link>
      </div>
    );
  }

  return (
    <div className="CartPage">
      {/* --- COLUMNA IZQUIERDA --- */}
      <div className="CartItemsList">
        {cart.map(p => (
          <div key={p.id} className="CartItem">
            <img src={p.image} alt={p.name} className="CartItem-img" />
            <div className="CartItem-details">
              <h3>{p.name}</h3>
              <p>Cant: {p.quantity}</p>
              <p>Precio: ${p.price}</p>
              <p>Subtotal: ${p.price * p.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      {/* --- COLUMNA DERECHA --- */}
      <div className="CartSummary">
        <h2>Resumen de Compra</h2>
        <div className="CartSummary-total">
          <span>Total</span>
          <span>${total}</span>
        </div>
        <div className="CartSummary-actions">
          <Link to='/checkout' className="Button Button-primary">Finalizar Compra</Link>
          <button onClick={() => clearCart()} className="Button Button-secondary">Limpiar Carrito</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;