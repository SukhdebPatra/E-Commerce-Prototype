import { useCart } from "../Context/CartContext";
import Button from "./Button";


export default function Cart() {
    const { cartItems, removeCart } = useCart();

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">🛒 Your Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <div className="alert alert-warning text-center" role="alert">
                    Your cart is empty.
                </div>
            ) : (
                <div className="row">
                    {cartItems.map((item) => (
                        <div key={item.id} className="col-12 col-md-6 col-lg-4 mb-4">
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="card-img-top p-3"
                                    style={{ height: '200px', objectFit: 'contain' }}
                                />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{item.title}</h5>
                                    <p className="card-text mb-1"><strong>Category:</strong> {item.category}</p>
                                    <p className="card-text mb-1"><strong>Price:</strong> ₹{item.price}</p>
                                    <p className="card-text"><strong>Rating:</strong> ⭐ {item.rating?.rate || 'N/A'}</p>
                                </div>
                                <div className="card-footer bg-white border-top-0">
                                    <Button
                                        onClick={() => removeCart(item.id)}
                                        title="Remove from Cart"
                                        className="btn btn-danger w-100"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>

    );
}
