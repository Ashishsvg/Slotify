
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarCheck } from "react-icons/fa";

function FinalCTA ()
{
    return (
        <section className="px-6 py-20 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl px-8 py-16 md:px-16 text-center">

                    {/* Decorative circles */ }
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />
                    <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-white/10 rounded-full" />

                    <div className="relative z-10 max-w-2xl mx-auto">

                        <div className="inline-flex items-center gap-2 bg-white/15 text-white px-4 py-2 rounded-full text-sm mb-6">
                            <FaCalendarCheck />
                            Your next appointment is just a click away
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                            Ready to Make Time for What Matters?
                        </h2>

                        <p className="text-indigo-100 mt-5 text-lg leading-relaxed">
                            Stop waiting and start scheduling. Find your preferred
                            service, choose a convenient time, and book with Slotify.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mt-9">
                            <Link
                                to="/book"
                                className="inline-flex items-center gap-3 bg-white text-indigo-600 px-7 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition"
                            >
                                Book Your Appointment
                                <FaArrowRight />
                            </Link>

                            <Link
                                to="/register"
                                className="px-7 py-4 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition"
                            >
                                Create Account
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default FinalCTA;
