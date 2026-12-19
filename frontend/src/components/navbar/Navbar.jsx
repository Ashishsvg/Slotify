
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaCalendarCheck } from "react-icons/fa";

function Navbar ()
{
    const [ menuOpen, setMenuOpen ] = useState( false );
    const navigate = useNavigate();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Book Appointment", path: "/book" },
        { name: "My Bookings", path: "/my-bookings" },
        { name: "Dashboard", path: "/dashboard" },
    ];
    const isLoggedIn = localStorage.getItem( "isLoggedIn" )

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */ }
                <Link to="/" className="flex items-center gap-2">
                    <FaCalendarCheck className="text-indigo-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-indigo-600">
                        Slotify
                    </h1>
                </Link>

                {/* Desktop Navigation */ }
                <div className="hidden md:flex items-center gap-8">
                    { navLinks.map( ( link ) => (
                        <NavLink
                            key={ link.path }
                            to={ link.path }
                            className={ ( { isActive } ) =>
                                `font-medium transition ${ isActive
                                    ? "text-indigo-600"
                                    : "text-gray-600 hover:text-indigo-600"
                                }`
                            }
                        >
                            { link.name }
                        </NavLink>
                    ) ) }
                </div>

                {/* Authentication */ }
                <div className="hidden md:flex items-center gap-4">
                    { isLoggedIn ? (
                        <button
                            onClick={ () =>
                            {
                                localStorage.setItem( "isLoggedIn", false );
                                localStorage.clear();
                                navigate( '/login' )
                            } }
                            className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100"


                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-gray-700 font-medium hover:text-indigo-600"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
                            >
                                Get Started
                            </Link>
                        </>
                    ) }
                </div>

                {/* Mobile Menu Button */ }
                <button
                    onClick={ () => setMenuOpen( !menuOpen ) }
                    className="md:hidden text-2xl text-gray-700"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Navigation */ }
            { menuOpen && (
                <div className="md:hidden px-6 pb-4 flex flex-col gap-4">
                    { navLinks.map( ( link ) => (
                        <NavLink
                            key={ link.path }
                            to={ link.path }
                            onClick={ () => setMenuOpen( false ) }
                            className="text-gray-700 hover:text-indigo-600"
                        >
                            { link.name }
                        </NavLink>
                    ) ) }

                    { !isLoggedIn ?
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Get Started</Link>
                        </> : <><Link to="/login" onClick={ () =>
                        {
                            localStorage.setItem( "isLoggedIn", false );
                            localStorage.clear();
                            navigate( '/login' )
                        } }>Logout</Link></>
                    }
                </div>
            ) }
        </nav>
    );
}

export default Navbar;
