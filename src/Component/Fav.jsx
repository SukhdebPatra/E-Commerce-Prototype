
import { useNavigate } from 'react-router-dom'
import { useFavItems } from '../Context/FavItem'
import Button from './Button'

export default function Fav() {

    const { removeFromFav, favItems } = useFavItems()
    const navigate = useNavigate()
    const buyNow = (id) => {
        navigate(`/buy-now/${id}`)
    }
    return (
        <>
            <h2 className='text-center'>Your Fav Items</h2>
            <div className="container mt-4">
                <div className="row">
                    {favItems.map((user) => (
                        <div key={user.id} className="col-12 col-md-6 col-lg-4 col-xl-3 mb-4">
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={user.image}
                                    alt={user.title}
                                    className="card-img-top p-3"
                                    style={{ height: '200px', objectFit: 'contain' }}
                                />
                                <div className="card-body d-flex flex-column justify-content-between">
                                    <h5 className="card-title">{user.title}</h5>
                                    <p className="card-text mb-1"><strong>Category:</strong> {user.category}</p>
                                    <p className="card-text mb-1"><strong>Price:</strong> ₹{user.price}</p>
                                    <p className="card-text"><strong>Rating:</strong> ⭐ {user.rating?.rate || 'N/A'}</p>
                                </div>

                                <div className="card-footer bg-white border-top-0">
                                    <div className="d-flex justify-content-between">
                                        <Button
                                            className="btn btn-sm btn-danger w-100 me-2"
                                            title="Remove"
                                            onClick={() => removeFromFav(user.id)}
                                        />
                                        <Button
                                            className="btn btn-sm btn-primary w-100"
                                            title="Buy Now"
                                            onClick={() => buyNow(user.id)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}
