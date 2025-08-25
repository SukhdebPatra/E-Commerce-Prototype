// Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import Button from '../Component/Button';
import { useState } from 'react';

function Navbar() {
    const [darkMode, setDarkMode] = useState(false);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.body.classList.toggle('bg-dark');
        document.body.classList.toggle('text-white')
            ;
    };
    const userLoggin = JSON.parse(localStorage.getItem('user'));

    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('user')
        navigate('/')
    }
    return (
        <nav className={`${darkMode ? 'navbar navbar-expand-lg navbar-light bg-light  shadow-sm sticky-top' : 'navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top'}`}>
            <div className="container">
                <Link className="navbar-brand fw-bold " to="/">{
                    userLoggin ? `Wellcome ${userLoggin.name} ` : 'Wellcome to our Website'
                } </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link" to="/"><strong>Home</strong> </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/cart"><strong>Cart</strong>  </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/fav"> <strong>Favorites</strong> </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contact"> <strong>Contact</strong></Link>
                        </li>

                        {/* Login / Logout */}
                        <li className="nav-item">
                            {userLoggin ? (
                                <div className="d-flex align-items-center gap-2">

                                    <button
                                       className={`${darkMode ? 'bg-light text-black' : 'text-white bg-danger'} btn btn-dark btn-sm ms-2 mt-1`}
                                        onClick={handleLogout}
                                        title="Logout"
                                    > <strong >
                                            Logout
                                        </strong>

                                    </button>
                                </div>
                            ) : (
                                <Link to="/user" className={`${darkMode ? 'bg-light text-black' : 'text-white bg-danger'} btn btn-dark btn-sm ms-2 mt-1`}>
                                    <strong  >
                                        Log In
                                    </strong>
                                </Link>
                            )}
                        </li>

                        {/* Dark Mode Toggle */}
                        <li className="nav-item">
                            <Button
                                className="btn btn-light btn-sm mt-1 mx-2"
                                title="Dark Mode"
                                onClick={toggleDarkMode} // Optional: connect this to your dark mode logic
                            >
                                🌙
                            </Button>
                        </li>
                    </ul>
                </div>


            </div>
        </nav>
    );
}

export default Navbar;
