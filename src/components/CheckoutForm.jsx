import { useState } from 'react';

const CheckoutForm = ({ onConfirm }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

    const handleConfirm = (event) => {
        event.preventDefault();
        console.log("Formulario enviado. Llamando a onConfirm...");

        const userData = { name, phone, email };
        onConfirm(userData);
    }

    return (
        <form onSubmit={handleConfirm} className="Form">
            <input className="Input" type="text" value={name} onChange={({ target }) => setName(target.value)} placeholder="Nombre" required />
            <input className="Input" type="tel" value={phone} onChange={({ target }) => setPhone(target.value)} placeholder="Teléfono" required />
            <input className="Input" type="email" value={email} onChange={({ target }) => setEmail(target.value)} placeholder="Email" required />
            <button type="submit" className="Button">Crear Orden</button>
        </form>
    )
}

export default CheckoutForm;