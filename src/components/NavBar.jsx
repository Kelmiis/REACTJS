import { Link, NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import './NavBar.css';

const NavBar = () => {
  return (
    <nav>
      <Link to="/">
        <h3>Mi Tienda de Libros</h3>
      </Link>
      <div>
        <NavLink to="/category/Comedia" className={({isActive}) => isActive ? 'ActiveOption' : 'Option'}>Comedia</NavLink>
        <NavLink to="/category/Terror" className={({isActive}) => isActive ? 'ActiveOption' : 'Option'}>Terror</NavLink>
        <NavLink to="/category/Romance" className={({isActive}) => isActive ? 'ActiveOption' : 'Option'}>Romance</NavLink>
        <NavLink to="/category/Historia" className={({isActive}) => isActive ? 'ActiveOption' : 'Option'}>Historia</NavLink>
      </div>
      <CartWidget />
    </nav>
  );
};

export default NavBar;