import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../Component/Button";
import { Loader } from "../Component/Loader";
import { useCart } from "../Context/CartContext";
import { useFavItems } from "../Context/FavItem";


export default function UserList({ data, loading, error }) {
  if (loading) return <Loader />
  if (error) return <p>Error :{error}</p>;
  const { addtoCart } = useCart()
  const { addtoFav } = useFavItems()
  const userLoggin = JSON.parse(localStorage.getItem('user'));

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')

  }
  return (
    <>

      <div className="d-flex justify-content-end align-items-center gap-3 my-3 mx-3 flex-wrap">
       
       
      </div>

      <div className="container">
        <h1 className="text-center">List of the product We have</h1>
        <div className="row">
          {data.map((user) => (
            <div key={user.id} className="col-lg-4 col-md-6 col-sm-12 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={user.image || "https://via.placeholder.com/200"}
                  alt={user.title}
                  loading="lazy"
                  className="card-img-top object-fit-contain p-3"
                  style={{ height: '220px' }}
                />

                <div className="card-body d-flex flex-column justify-content-between">
                  <h5 className="card-title text-truncate">{user.title}</h5>
                  <p className="card-text text-muted mb-1">
                    <small>Category: <strong>{user.category}</strong></small>
                  </p>
                  <p className="mb-2">
                    Rating: <strong>{user.rating?.rate ?? 'N/A'}</strong>
                  </p>

                  <div className="row g-2 text-center mt-auto">
                    <div className="col-4">
                      <Button
                        onClick={() => addtoCart(user)}
                        className="btn btn-dark btn-sm w-100"
                        title="Add to Cart"
                      >
                        🛒
                      </Button>
                    </div>
                    <div className="col-4">
                      <Button
                        onClick={() => addtoFav(user)}
                        className="btn btn-danger btn-sm w-100"
                        title="Favorites"
                      >
                        ❤️
                      </Button>
                    </div>
                    <div className="col-4">
                      <Link
                        to={`buy-now/${user.id}`}
                        state={user}
                        className="btn btn-success btn-sm w-100"
                        title="Buy Now"
                      >
                        Buy
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          ))}

        </div>
      </div>
    </>
  );
}
