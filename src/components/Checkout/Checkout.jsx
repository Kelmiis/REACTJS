import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, where, documentId, writeBatch, addDoc } from "firebase/firestore";
import { db } from '../../services/firebase/firebaseConfig';
import { CartContext } from '../../context/CartContext';
import CheckoutForm from '../CheckoutForm/CheckoutForm';
import './Checkout.css';

const Checkout = () => {
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');
  const { cart, total, clearCart } = useContext(CartContext);

  const createOrder = async (userData) => {
    console.log("Función createOrder iniciada con datos:", userData);

    setLoading(true);
    try {
      const objOrder = {
        buyer: userData,
        items: cart,
        total: total,
        date: new Date()
      };

      const batch = writeBatch(db);
      const outOfStock = [];
      const ids = cart.map(prod => prod.id);
      const productsRef = collection(db, 'products');
      const productsAddedFromFirestore = await getDocs(query(productsRef, where(documentId(), 'in', ids)));
      const { docs } = productsAddedFromFirestore;

      docs.forEach(doc => {
        const dataDoc = doc.data();
        const stockDb = dataDoc.stock;
        const productAddedToCart = cart.find(prod => prod.id === doc.id);
        const prodQuantity = productAddedToCart?.quantity;

        if (stockDb >= prodQuantity) {
          batch.update(doc.ref, { stock: stockDb - prodQuantity });
        } else {
          outOfStock.push({ id: doc.id, ...dataDoc });
        }
      });

      if (outOfStock.length === 0) {
        const orderRef = collection(db, 'orders');
        const orderAdded = await addDoc(orderRef, objOrder);
        await batch.commit();
        clearCart();
        setOrderId(orderAdded.id);
      } else {
        alert('Hay productos que están fuera de stock.');
      }
    } catch (error) {
      console.error("Error detectado al crear la orden:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h1>Se está creando su orden...</h1>;
  }

  if (orderId) {
    return (
      <div className="OrderConfirmation">
        <svg className="Checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle className="Checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
          <path className="Checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
        </svg>
        <h1>¡Gracias por comprar en One Libro!</h1>
        <p>Tu orden ha sido creada exitosamente.</p>
        <div className="OrderId-container">
          <p>El ID de tu orden es:</p>
          <strong className="OrderId">{orderId}</strong>
        </div>
        <Link to='/' className="Button-home">Regresar al Inicio</Link>
      </div>
    );
  }

  return (
    <div className="CheckoutPage">
      <h1>Checkout</h1>
      <div className="CheckoutContainer">
        <div className="CheckoutFormContainer">
          <CheckoutForm onConfirm={createOrder} />
        </div>
        <div className="CheckoutImageContainer">
          <img src="/public/images/libro1.png" alt="Libro decorativo" />
        </div>
      </div>
    </div>
  );
};

export default Checkout;