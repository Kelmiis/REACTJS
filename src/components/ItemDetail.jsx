import ItemCount from './ItemCount';
import './ItemDetail.css';

const ItemDetail = ({ name, description, price, stock }) => {
  const handleOnAdd = (quantity) => {
    console.log(`Se agregaron ${quantity} unidades`);
  };

  return (
    <article className="ItemDetail">
      <h2>{name}</h2>
      <p>{description}</p>
      <h3>${price}</h3>
      <footer>
        <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
      </footer>
    </article>
  );
};

export default ItemDetail;