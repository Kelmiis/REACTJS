import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import cartIcon from '../../assets/cart.svg';

const CartWidget = () => {
  const { totalQuantity } = useContext(CartContext);

  return (
    <Link to="/cart" className="CartWidget">
      <img src={cartIcon} alt="Carrito de compras" className="CartIcon" />
      {totalQuantity > 0 && (
        <span className="CartBadge">{totalQuantity}</span>
      )}
    </Link>
  );
};

export default CartWidget;