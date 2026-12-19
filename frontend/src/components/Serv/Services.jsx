
import { Link } from "react-router-dom";
import
{
    FaBriefcase,
    FaUserGraduate,
    FaLaptop,
    FaComments,
    FaArrowRight
} from "react-icons/fa";

function Services ()
{
    const services = [
        {
            id: 1,
            title: "Consultation",
            description: "Get expert guidance and discuss your requirements.",
            duration: "30 minutes",
            icon: <FaBriefcase />,
            color: "bg-blue-100 text-blue-600",
        },
        {
            id: 2,
            title: "Personal Session",
            description: "One-on-one sessions tailored to your needs.",
            duration: "45 minutes",
            icon: <FaUserGraduate />,
            color: "bg-purple-100 text-purple-600",
        },
        {
            id: 3,
            title: "Technical Support",
            description: "Get help resolving technical issues and problems.",
            duration: "30 minutes",
            icon: <FaLaptop />,
            color: "bg-green-100 text-green-600",
        },
        {
            id: 4,
            title: "General Discussion",
            description: "Connect with us and discuss anything you need.",
            duration: "60 minutes",
            icon: <FaComments />,
            color: "bg-orange-100 text-orange-600",
        },
    ];

    return (
        <section className="bg-white py-24 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */ }
                <div className="text-center mb-14">
                    <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm">
                        What We Offer
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                        Find the Right Service for You
                    </h2>

                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                        Explore our services, choose a convenient time,
                        and book your appointment in just a few clicks.
                    </p>
                </div>

                {/* Service Cards */ }
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
                    { services.map( ( service ) => (
                        <div
                            key={ service.id }
                            className="group border border-gray-200 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-2 transition duration-300"
                        >
                            {/* Icon */ }
                            <div className={ `w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${ service.color }` }>
                                { service.icon }
                            </div>

                            {/* Content */ }
                            <h3 className="text-xl font-bold text-gray-900 mt-6">
                                { service.title }
                            </h3>

                            <p className="text-gray-500 text-sm leading-relaxed mt-3 min-h-12">
                                { service.description }
                            </p>

                            {/* Duration */ }
                            <div className="border-t border-gray-100 mt-6 pt-5">
                                <p className="text-sm text-gray-500">
                                    Duration
                                </p>

                                <p className="font-semibold text-gray-800 mt-1">
                                    { service.duration }
                                </p>
                            </div>

                            {/* Button */ }
                            <Link
                                to="/book"
                                className="flex items-center justify-between mt-6 text-indigo-600 font-semibold group-hover:text-indigo-800"
                            >
                                Book Now
                                <FaArrowRight className="group-hover:translate-x-1 transition" />
                            </Link>
                        </div>
                    ) ) }
                </div>

                {/* Bottom CTA */ }
                <div className="text-center mt-14">
                    <Link
                        to="/book"
                        className="inline-flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
                    >
                        Explore All Services
                        <FaArrowRight />
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default Services;
