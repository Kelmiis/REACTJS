import React from 'react';
import CartWidget from './CartWidget'; 

const NavBar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f8f9fa' }}>
      <div>
        <h1 style={{ margin: 0 }}>Mi Tienda de Libros</h1> 
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '20px', margin: 0 }}>
        <li><a href="#">ESTANTERÍA 1</a></li>
        <li><a href="#">ESTANTERÍA 2</a></li>
      </ul>
      <CartWidget /> 
    </nav>
  );
};

export default NavBar;