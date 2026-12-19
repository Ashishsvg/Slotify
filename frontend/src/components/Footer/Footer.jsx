
import { Link } from "react-router-dom";
import
{
    FaCalendarCheck,
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaArrowRight
} from "react-icons/fa";

function Footer ()
{
    return (
        <footer className="bg-gray-950 text-gray-300 px-6 pt-16 pb-8">
            <div className="max-w-7xl mx-auto">

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand */ }
                    <div>
                        <Link to="/" className="flex items-center gap-2">
                            <FaCalendarCheck className="text-indigo-400 text-2xl" />
                            <span className="text-2xl font-bold text-white">
                                Slotify
                            </span>
                        </Link>

                        <p className="text-gray-400 mt-5 leading-relaxed text-sm">
                            Your time. Your schedule. Simplified.
                            Book appointments easily and manage your
                            schedule without the hassle.
                        </p>

                        <div className="flex gap-4 mt-6 text-xl">
                            <a href="https://instagram.com" target="_blank" rel="noreferrer"
                                aria-label="Instagram" className="hover:text-indigo-400 transition">
                                <FaInstagram />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                                aria-label="LinkedIn" className="hover:text-indigo-400 transition">
                                <FaLinkedin />
                            </a>
                            <a href="https://github.com" target="_blank" rel="noreferrer"
                                aria-label="GitHub" className="hover:text-indigo-400 transition">
                                <FaGithub />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */ }
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-sm">
                            <Link to="/" className="hover:text-white transition">Home</Link>
                            <Link to="/book" className="hover:text-white transition">Book Appointment</Link>
                            <Link to="/my-bookings" className="hover:text-white transition">My Bookings</Link>
                            <Link to="/dashboard" className="hover:text-white transition">Dashboard</Link>
                        </div>
                    </div>

                    {/* Account */ }
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Your Account
                        </h3>

                        <div className="flex flex-col gap-3 text-sm">
                            <Link to="/login" className="hover:text-white transition">Login</Link>
                            <Link to="/register" className="hover:text-white transition">Create Account</Link>
                            <Link to="/profile" className="hover:text-white transition">My Profile</Link>
                        </div>
                    </div>

                    {/* CTA */ }
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Get Started
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Ready to simplify your scheduling? Book your next appointment today.
                        </p>

                        <Link
                            to="/book"
                            className="inline-flex items-center gap-2 mt-5 bg-indigo-600 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
                        >
                            Book Now
                            <FaArrowRight />
                        </Link>
                    </div>

                </div>

                {/* Bottom Footer */ }
                <div className="border-t border-gray-800 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">

                    <p>
                        © { new Date().getFullYear() } Slotify. All rights reserved.
                    </p>

                    <p>
                        Made with care to make scheduling simpler.
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
