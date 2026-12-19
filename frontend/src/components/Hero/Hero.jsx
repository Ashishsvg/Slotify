
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarCheck, FaClock, FaCheckCircle } from "react-icons/fa";

function Hero ()
{
    return (
        <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-[85vh] flex items-center">
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

                {/* Left Content */ }
                <div>
                    <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                        <FaCalendarCheck />
                        Simple. Fast. Convenient.
                    </span>

                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        Your Time Matters.
                        <span className="block text-indigo-600">
                            Book It Smarter.
                        </span>
                    </h1>

                    <p className="text-gray-600 text-lg mt-6 leading-relaxed max-w-lg">
                        Skip the waiting and endless calls. Discover available
                        appointments, choose a time that works for you, and
                        book your next service in just a few clicks.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <Link
                            to="/book"
                            className="flex items-center gap-3 bg-indigo-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
                        >
                            Book an Appointment
                            <FaArrowRight />
                        </Link>

                        <Link
                            to="/login"
                            className="px-7 py-4 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition"
                        >
                            Get Started
                        </Link>
                    </div>

                    <div className="flex flex-wrap gap-6 mt-10 text-sm text-gray-600">
                        <span className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            Easy Booking
                        </span>

                        <span className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            Flexible Scheduling
                        </span>

                        <span className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            Quick Confirmation
                        </span>
                    </div>
                </div>

                {/* Right Booking Preview */ }
                <div className="relative">
                    <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-100 p-8 border border-gray-100 max-w-md mx-auto">

                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <p className="text-gray-500 text-sm">Welcome to Slotify</p>
                                <h2 className="text-2xl font-bold text-gray-900 mt-1">
                                    Book your slot
                                </h2>
                            </div>

                            <div className="bg-indigo-100 p-4 rounded-2xl">
                                <FaCalendarCheck className="text-indigo-600 text-2xl" />
                            </div>
                        </div>

                        <p className="font-semibold text-gray-800 mb-4">
                            Select a time
                        </p>

                        <div className="grid grid-cols-3 gap-3">
                            { [ "09:00 AM", "10:00 AM", "11:00 AM",
                                "12:00 PM", "02:00 PM", "04:00 PM" ].map( ( time, index ) => (
                                    <div
                                        key={ time }
                                        className={ `py-3 text-center rounded-xl text-sm font-medium border ${ index === 1
                                            ? "bg-indigo-600 text-white border-indigo-600"
                                            : "bg-white text-gray-600 border-gray-200"
                                            }` }
                                    >
                                        { time }
                                    </div>
                                ) ) }
                        </div>

                        <div className="bg-indigo-50 rounded-2xl p-4 mt-7">
                            <div className="flex items-center gap-3">
                                <FaClock className="text-indigo-600 text-xl" />
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Your appointment
                                    </p>
                                    <p className="font-semibold text-gray-900">
                                        10:00 AM · Selected
                                    </p>
                                </div>
                            </div>
                        </div>

                        <button className="w-full mt-6 bg-indigo-600 text-white py-4 rounded-xl font-semibold">
                            Confirm Appointment
                        </button>

                        <p className="text-center text-xs text-gray-400 mt-4">
                            A simpler way to manage your time.
                        </p>
                    </div>

                    {/* Floating badge */ }
                    <div className="absolute -bottom-5 -left-3 md:-left-8 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3">
                        <div className="bg-green-100 p-3 rounded-full">
                            <FaCheckCircle className="text-green-600" />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 text-sm">
                                Booking made!
                            </p>
                            <p className="text-xs text-gray-500">
                                Your slot is reserved
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
