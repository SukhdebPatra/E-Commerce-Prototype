import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';


function AppLayout() {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <main className="flex-grow-1">
                <Outlet /> {/* This renders child routes */}
            </main>
            <Footer />
        </div>
    );
}

export default AppLayout;
