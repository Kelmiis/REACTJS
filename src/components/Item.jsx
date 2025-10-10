import { Link } from 'react-router-dom';

const Item = ({ id, name, image, price }) => {
  return (
    <article className="Item">
      <div className="Item-image-container"> {/* <-- Este div es crucial */}
        <img src={image} alt={name} className="Item-img" />
      </div>

      <div className="Item-content">
        <h4 className="Item-title">{name}</h4>
        <p className="Item-price">${price}</p>
        <Link to={`/item/${id}`} className="Item-link">Ver detalle</Link>
      </div>
    </article>
  );
};

export default Item;
