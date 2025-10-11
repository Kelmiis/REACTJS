import { Link, NavLink } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';
import './NavBar.css';
import logo from '../../assets/logo.jpg';

const NavBar = () => {
  return (
    <nav className="navbar">
      <Link to="/">
        <img src={logo} alt="Logo Mi Tienda de Libros" className="navbar-logo" />
      </Link>
      
      <div className="categories">
        <NavLink to="/category/comedia" className="Option">Comedia</NavLink>
        <NavLink to="/category/terror" className="Option">Terror</NavLink>
        <NavLink to="/category/romance" className="Option">Romance</NavLink>
        <NavLink to="/category/historia" className="Option">Historia</NavLink>
      </div>
      
      <CartWidget />
    </nav>
  );
};

export default NavBar;