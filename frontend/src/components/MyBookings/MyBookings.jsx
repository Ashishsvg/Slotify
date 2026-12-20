
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import
{
    FaCalendarAlt,
    FaClock,
    FaPlus,
    FaTimes,
    FaArrowLeft
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "https://slotify-api-envv.onrender.com";

function MyBookings ()
{
    const navigate = useNavigate();

    const [ bookings, setBookings ] = useState( [] );
    const [ loading, setLoading ] = useState( true );
    const [ error, setError ] = useState( "" );
    const [ cancellingId, setCancellingId ] = useState( null );
    const [ authError, setAuthError ] = useState( false )

    // GET: Fetch logged-in user's appointments
    const getBookings = async () =>
    {
        try
        {
            const token = localStorage.getItem( "token" );



            const response = await fetch( `${ API_URL }/api/appointments/my`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${ token }`,
                },
            } );

            const data = await response.json();

            if ( response.status === 401 )
            {

                setAuthError( true )
                localStorage.removeItem( "token" );
                localStorage.removeItem( "user" );
                setTimeout( () =>
                {
                    navigate( "/login" );
                    return;
                }, 4000 )
            }

            if ( !response.ok )
            {
                throw new Error( data.message || "Failed to fetch bookings" );
            }

            setBookings( data.appointments || [] );

        } catch ( err )
        {
            setError( err.message );
        } finally
        {
            setLoading( false );
        }
    };

    // Run GET request once when component mounts
    useEffect( () =>
    {
        getBookings();
    }, [] );

    // PATCH: Cancel appointment
    const handleCancel = async ( id ) =>
    {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if ( !confirmed ) return;

        try
        {
            setCancellingId( id );
            setError( "" );

            const token = localStorage.getItem( "token" );

            const response = await fetch(
                `${ API_URL }/api/appointments/${ id }/cancel`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${ token }`,
                    },
                }
            );

            const data = await response.json();

            if ( response.status === 401 )
            {
                localStorage.removeItem( "token" );
                localStorage.removeItem( "user" );
                navigate( "/login" );
                return;
            }

            if ( !response.ok )
            {
                throw new Error( data.message || "Could not cancel appointment" );
            }

            // Update only the cancelled booking
            setBookings( ( prev ) =>
                prev.map( ( booking ) =>
                    booking._id === id
                        ? { ...booking, status: "cancelled" }
                        : booking
                )
            );

        } catch ( err )
        {
            setError( err.message );
        } finally
        {
            setCancellingId( null );
        }
    };

    const formatDate = ( date ) =>
    {
        return new Date( date ).toLocaleDateString( "en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        } );
    };

    if ( loading )
    {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading your bookings...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-5xl mx-auto">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                    <div>
                        <Link
                            to="/"
                            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-8"
                        >
                            <FaArrowLeft /> Back to Home
                        </Link>
                        <h1 className="text-3xl font-bold text-slate-900">
                            My Bookings
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Manage and track your appointments.
                        </p>
                    </div>

                    <Link
                        to="/book"
                        className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-medium"
                    >
                        <FaPlus /> New Appointment
                    </Link>
                </div>

                { authError && ( <div className="text-center flex flex-col"><h1>You need to login to see appointments</h1><p>redirecting to login in 5...</p></div> ) }

                { error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">
                        { error }
                    </div>
                ) }
                { !authError &&
                    <div className="space-y-5">

                        { bookings.map( ( booking ) => (
                            <div
                                key={ booking._id }
                                className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h2 className="text-xl font-semibold text-slate-900">
                                                { booking.serviceId?.name || "Service unavailable" }
                                            </h2>

                                            <span
                                                className={ `text-xs font-semibold px-3 py-1 rounded-full ${ booking.status === "upcoming"
                                                    ? "bg-indigo-50 text-indigo-600"
                                                    : booking.status === "completed"
                                                        ? "bg-green-50 text-green-600"
                                                        : "bg-red-50 text-red-600"
                                                    }` }
                                            >
                                                { booking.status }
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-5 mt-4 text-sm text-slate-500">
                                            <span className="flex items-center gap-2">
                                                <FaCalendarAlt />
                                                { formatDate( booking.date ) }
                                            </span>

                                            <span className="flex items-center gap-2">
                                                <FaClock />
                                                { booking.timeSlot }
                                            </span>
                                        </div>

                                        <p className="text-sm text-slate-500 mt-3">
                                            Reason: { booking.reason || "Not specified" }
                                        </p>

                                        <p className="text-sm font-semibold text-indigo-600 mt-2">
                                            ₹{ booking.price }
                                        </p>
                                    </div>

                                    { booking.status === "upcoming" && (
                                        <button
                                            onClick={ () => handleCancel( booking._id ) }
                                            disabled={ cancellingId === booking._id }
                                            className="flex items-center justify-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50 px-4 py-2 rounded-lg transition"
                                        >
                                            <FaTimes />
                                            { cancellingId === booking._id
                                                ? "Cancelling..."
                                                : "Cancel" }
                                        </button>
                                    ) }

                                </div>
                            </div>
                        ) ) }

                    </div>
                }
                { bookings.length || authError === 0 && (
                    <div className="text-center bg-white rounded-2xl p-12">
                        <h2 className="text-xl font-semibold">
                            No appointments yet
                        </h2>
                        <p className="text-slate-500 mt-2">
                            Book your first appointment to get started.
                        </p>

                        <Link
                            to="/book"
                            className="inline-block mt-5 bg-indigo-600 text-white px-5 py-3 rounded-lg"
                        >
                            Book an Appointment
                        </Link>
                    </div>
                ) }

            </div>
        </div>
    );
}

export default MyBookings;
