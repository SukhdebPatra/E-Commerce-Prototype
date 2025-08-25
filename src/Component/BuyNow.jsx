import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from './Button';

export default function BuyNow() {
    const [userData, setUserData] = useState({
        name: '',
        address: '',
        phone: ''
    });
    const [show,setShow]=useState(false)
    const navigate = useNavigate()



    const { state: product } = useLocation();


    const shippingcharge = 50
    const total = product ? product.price + shippingcharge : 0



    // Load data from localStorage when component mounts
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUserData(storedUser);
        }
        if (!storedUser) {
            alert('Please login First')
            setShow(true)
            navigate('/user')
        }

    }, []);

    const handlePlaceOrder = () => {
        const order = {
            product: product.title,
            price: product.price,
            shipping: shippingcharge,
            total,
            user: userData,
            date: new Date().toDateString()
        }
        const previousOrders = JSON.parse(localStorage.getItem('orders')) || [];
        localStorage.setItem('orders', JSON.stringify([...previousOrders, order]));
        alert('✅ Order placed successfully!');
        navigate('/'); // redirect to home or orders page
    }
    if (!product) {
        return <h4 className="text-center mt-5 text-danger">No product selected to buy.</h4>;
    }
    return (
        <div className="container mt-5">
            <div class="alert alert-danger" role="alert">
               Please log in First.
            </div>
            <h2 className="text-center mb-4">🛍 Buy Now</h2>

            <div className="row">
                {/* Left: Shipping Form */}
                <div className="col-md-6">
                    <h5>Shipping Details</h5>
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="John Doe"
                                value={userData.name}
                                readOnly
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Address</label>
                            <textarea
                                className="form-control"
                                rows="3"
                                placeholder="123 Main St"
                                value={userData.address}
                                readOnly
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Phone</label>
                            <input
                                type="tel"
                                className="form-control"
                                placeholder="9876543210"
                                value={userData.phone}
                                readOnly
                            />
                        </div>
                    </form>
                </div>

                {/* Right: Order Summary */}
                <div className="col-md-6">
                    <h5>Order Summary</h5>
                    <ul className="list-group mb-3">
                        <li className="list-group-item d-flex justify-content-between">
                            <span>Product Name</span>
                            <strong>₹{product.price}</strong>
                        </li>
                        <li className="list-group-item d-flex justify-content-between">
                            <span>Shipping</span>
                            <span>₹{shippingcharge}</span>
                        </li>
                        <li className="list-group-item d-flex justify-content-between">
                            <span>Total</span>
                            <strong>₹{total}</strong>
                        </li>
                    </ul>

                    <Button className="btn btn-success w-100 mb-2" onClick={handlePlaceOrder} title='Place Order' />
                </div>
            </div>
        </div>
    );
}
