
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import
{
    FaCalendarCheck,
    FaClock,
    FaCheckCircle,
    FaArrowRight,
    FaArrowLeft,
    FaPlus,
} from "react-icons/fa";

function Dashboard ()
{
    const navigate = useNavigate();

    const [ appointments, setAppointments ] = useState( [] );
    const [ loading, setLoading ] = useState( true );
    const [ error, setError ] = useState( "" );

    const user = JSON.parse( localStorage.getItem( "user" ) || "null" );
    console.log( user )

    // GET dashboard appointments
    useEffect( () =>
    {
        const fetchAppointments = async () =>
        {
            try
            {
                const token = localStorage.getItem( "token" );

                if ( !token )
                {
                    navigate( "/login" );
                    return;
                }

                const response = await fetch(
                    `${ import.meta.env.VITE_API_URL || "https://slotify-api-envv.onrender.com" }/api/appointments/my`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${ token }`,
                        },
                    }
                );

                const data = await response.json();

                if ( response.status === 401 )
                {
                    localStorage.removeItem( "token" );
                    navigate( "/login" );
                    return;
                }

                if ( !response.ok )
                {
                    throw new Error( data.message || "Failed to fetch appointments" );
                }

                setAppointments( data.appointments || [] );

            } catch ( err )
            {
                setError( err.message );
            } finally
            {
                setLoading( false );
            }
        };

        fetchAppointments();
    }, [ navigate ] );

    // Calculate statistics from API data
    const totalBookings = appointments.length;

    const upcomingBookings = appointments.filter(
        ( appointment ) => appointment.status === "upcoming"
    );

    const completedBookings = appointments.filter(
        ( appointment ) => appointment.status === "completed"
    );

    // Sort upcoming appointments by date
    const sortedUpcoming = [ ...upcomingBookings ].sort(
        ( a, b ) => new Date( a.date ) - new Date( b.date )
    );

    const stats = [
        {
            title: "Total Bookings",
            value: totalBookings,
            icon: <FaCalendarCheck />,
            color: "bg-indigo-100 text-indigo-600",
        },
        {
            title: "Upcoming",
            value: upcomingBookings.length,
            icon: <FaClock />,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Completed",
            value: completedBookings.length,
            icon: <FaCheckCircle />,
            color: "bg-green-100 text-green-600",
        },
    ];

    // Format appointment date
    const formatDate = ( date ) =>
    {
        return new Date( date ).toLocaleDateString( "en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        } );
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">

                {/* Welcome */ }
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
                    <div>
                        <Link
                            to="/"
                            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-8"
                        >
                            <FaArrowLeft /> Back to Home
                        </Link>
                        <p className="text-indigo-600 font-medium mb-2">
                            Customer Dashboard
                        </p>

                        <h1 className="text-3xl font-bold text-slate-900">
                            Welcome back, { user?.name.split( " " )[ 0 ] || "there" }!
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Here's what's happening with your appointments.
                        </p>
                    </div>

                    <Link
                        to="/book"
                        className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-medium"
                    >
                        <FaPlus /> Book Appointment
                    </Link>
                </div>

                {/* Loading */ }
                { loading && (
                    <div className="text-center py-16 text-slate-500">
                        Loading your dashboard...
                    </div>
                ) }

                {/* Error */ }
                { !loading && error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8">
                        { error }
                        <button
                            onClick={ () => window.location.reload() }
                            className="ml-3 underline font-semibold"
                        >
                            Retry
                        </button>
                    </div>
                ) }

                {/* Dashboard content */ }
                { !loading && !error && (
                    <>
                        {/* Statistics */ }
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                            { stats.map( ( stat ) => (
                                <div
                                    key={ stat.title }
                                    className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-slate-500">
                                                { stat.title }
                                            </p>

                                            <h2 className="text-3xl font-bold text-slate-900 mt-2">
                                                { stat.value }
                                            </h2>
                                        </div>

                                        <div className={ `p-4 rounded-xl ${ stat.color }` }>
                                            { stat.icon }
                                        </div>
                                    </div>
                                </div>
                            ) ) }
                        </div>

                        {/* Upcoming Appointments */ }
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">

                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        Upcoming Appointments
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Your next scheduled sessions.
                                    </p>
                                </div>

                                <Link
                                    to="/my-bookings"
                                    className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center gap-2"
                                >
                                    View All <FaArrowRight />
                                </Link>
                            </div>

                            { sortedUpcoming.length === 0 ? (
                                <div className="text-center py-12">
                                    <FaCalendarCheck className="text-4xl text-slate-300 mx-auto mb-4" />

                                    <h3 className="font-semibold text-slate-800">
                                        No upcoming appointments
                                    </h3>

                                    <p className="text-sm text-slate-500 mt-2">
                                        Book your first appointment to get started.
                                    </p>

                                    <Link
                                        to="/book"
                                        className="inline-block mt-5 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
                                    >
                                        Book Now
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    { sortedUpcoming.slice( 0, 5 ).map( ( appointment ) => (
                                        <div
                                            key={ appointment._id }
                                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-slate-50 rounded-xl"
                                        >
                                            <div>
                                                <h3 className="font-semibold text-slate-800">
                                                    { appointment.serviceId?.name || "Service" }
                                                </h3>

                                                <p className="text-sm text-slate-500 mt-2">
                                                    { formatDate( appointment.date ) } · { appointment.timeSlot }
                                                </p>
                                            </div>

                                            <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-2 rounded-full w-fit">
                                                Upcoming
                                            </span>
                                        </div>
                                    ) ) }
                                </div>
                            ) }

                        </div>
                    </>
                ) }

            </div>
        </div>
    );
}

export default Dashboard;
