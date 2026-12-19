
import
{
    FaSearch,
    FaCalendarAlt,
    FaCheckCircle,
    FaArrowRight
} from "react-icons/fa";

const steps = [
    {
        id: 1,
        number: "01",
        title: "Choose Your Service",
        description:
            "Explore available services and find the one that matches your needs.",
        icon: <FaSearch />,
    },
    {
        id: 2,
        number: "02",
        title: "Pick Your Time",
        description:
            "Choose a convenient date and select from available appointment slots.",
        icon: <FaCalendarAlt />,
    },
    {
        id: 3,
        number: "03",
        title: "Confirm Booking",
        description:
            "Confirm your appointment and manage everything from your dashboard.",
        icon: <FaCheckCircle />,
    },
];

function HowItWorks ()
{
    return (
        <section className="bg-gray-50 py-24 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Heading */ }
                <div className="text-center mb-16">
                    <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm">
                        Simple Process
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                        Booking Made Simple
                    </h2>

                    <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                        Three simple steps are all it takes to schedule
                        your next appointment.
                    </p>
                </div>

                {/* Steps */ }
                <div className="grid md:grid-cols-3 gap-8">
                    { steps.map( ( step ) => (
                        <div
                            key={ step.id }
                            className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition duration-300"
                        >
                            <div className="flex justify-between items-center">
                                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 text-2xl">
                                    { step.icon }
                                </div>

                                <span className="text-4xl font-bold text-gray-100">
                                    { step.number }
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mt-7">
                                { step.title }
                            </h3>

                            <p className="text-gray-500 leading-relaxed mt-3">
                                { step.description }
                            </p>

                            <div className="mt-7 text-indigo-600 flex items-center gap-2 text-sm font-semibold">
                                Step { step.number }
                                <FaArrowRight />
                            </div>
                        </div>
                    ) ) }
                </div>

            </div>
        </section>
    );
}

export default HowItWorks;
