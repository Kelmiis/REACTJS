import { Link } from 'react-router-dom';

const Item = ({ id, name, price, img }) => {
  return (
    <article className="Item">
      <div className="Item-portada">
        <img src={img} alt={name} className="Item-img" />
      </div>
      <div className="Item-contenido">
        <h4 className="Item-titulo">{name}</h4>
        <p className="Item-precio">Precio: ${price}</p>
        <Link to={`/item/${id}`} className="Item-link">Ver detalle</Link>
      </div>
    </article>
  );
};

export default Item;