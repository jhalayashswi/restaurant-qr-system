import React from 'react';
import { useCart } from '../hooks/useCart';
import Button from '../components/shared/Button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CustomerHeader from '../components/customer/CustomerHeader';

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);


const CustomerCartPage: React.FC = () => {
    const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
    const location = useLocation();
    const navigate = useNavigate();
    const table = location.state?.table;

    const handleProceedToPayment = () => {
        if (!table) {
            alert("Table information is missing. Please re-scan the QR code.");
            navigate('/');
            return;
        }
        navigate('/payment', { state: { table: table } });
    };

    if (cartItems.length === 0) {
        return (
            <>
                <CustomerHeader />
                <div className="text-center p-8">
                    <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
                    <Link to={table ? `/t/${table.id}` : '/'}>
                        <Button>Back to Menu</Button>
                    </Link>
                </div>
            </>
        )
    }

    return (
        <>
            <CustomerHeader />
            <div className="container mx-auto max-w-2xl p-4">
                <header className="my-6">
                    <h1 className="text-3xl font-bold text-center">Your Order {table ? `at ${table.name}`: ''}</h1>
                </header>
                <main className="bg-white p-6 rounded-lg shadow-md">
                    <div className="space-y-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex items-center space-x-4">
                                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover"/>
                                <div className="flex-grow">
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-textSecondary">₹{item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <input 
                                        type="number" 
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                        className="w-16 text-center border rounded-md"
                                        min="1"
                                    />
                                </div>
                                <span className="font-semibold w-20 text-right">₹{(item.price * item.quantity).toFixed(2)}</span>
                                <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.id)}><TrashIcon /></Button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-6 border-t">
                        <div className="flex justify-between items-center text-xl font-bold">
                            <span>Total</span>
                            <span>₹{cartTotal.toFixed(2)}</span>
                        </div>
                        <Button onClick={handleProceedToPayment} className="w-full mt-6" size="lg" variant="secondary">
                            Proceed to Payment
                        </Button>
                    </div>
                </main>
            </div>
        </>
    );
};

export default CustomerCartPage;