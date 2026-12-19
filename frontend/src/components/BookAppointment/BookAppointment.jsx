
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import
{
    FaClock,
    FaArrowLeft,
    FaCheckCircle,
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "https://slotify-api-envv.onrender.com";

function BookAppointment ()
{
    const navigate = useNavigate();

    const [ services, setServices ] = useState( [] );
    const [ selectedService, setSelectedService ] = useState( "" );
    const [ selectedDate, setSelectedDate ] = useState( "" );
    const [ selectedTime, setSelectedTime ] = useState( "" );
    const [ reason, setReason ] = useState( "" );

    const [ loadingServices, setLoadingServices ] = useState( true );
    const [ submitting, setSubmitting ] = useState( false );

    const [ success, setSuccess ] = useState( "" );
    const [ error, setError ] = useState( "" );

    // Fetch available services when the component loads
    useEffect( () =>
    {
        const fetchServices = async () =>
        {
            try
            {
                const response = await fetch( `${ API_URL }/api/services` );
                const data = await response.json();

                if ( !response.ok )
                {
                    throw new Error( data.message || "Could not fetch services" );
                }

                setServices( data.services || [] );
            } catch ( err )
            {
                setError( err.message );
            } finally
            {
                setLoadingServices( false );
            }
        };

        fetchServices();
    }, [] );

    // Get today's date in local time
    const today = new Date();
    const minDate = [
        today.getFullYear(),
        String( today.getMonth() + 1 ).padStart( 2, "0" ),
        String( today.getDate() ).padStart( 2, "0" ),
    ].join( "-" );

    // Submit appointment
    const handleSubmit = async ( e ) =>
    {
        e.preventDefault();

        setError( "" );
        setSuccess( "" );

        const token = localStorage.getItem( "token" );

        if ( !token )
        {
            navigate( "/login" );
            return;
        }

        if ( !selectedService || !selectedDate || !selectedTime )
        {
            setError( "Please select a service, date and time." );
            return;
        }

        // Data expected by the backend
        const booking = {
            serviceId: selectedService,
            date: selectedDate,
            timeSlot: selectedTime,
            reason,
        };

        try
        {
            setSubmitting( true );

            const response = await fetch( `${ API_URL }/api/appointments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${ token }`,
                },
                body: JSON.stringify( booking ),
            } );

            const data = await response.json();

            if ( !response.ok )
            {
                throw new Error( data.message || "Booking failed" );
            }

            setSuccess( "Your appointment has been booked successfully!" );

            // Reset form only after successful booking
            setSelectedService( "" );
            setSelectedDate( "" );
            setSelectedTime( "" );
            setReason( "" );

        } catch ( err )
        {
            setError( err.message );
        } finally
        {
            setSubmitting( false );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">

                <Link
                    to="/"
                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-8"
                >
                    <FaArrowLeft /> Back to Home
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Book an Appointment
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Choose a service and find a time that works for you.
                    </p>
                </div>

                { success && (
                    <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 flex items-center gap-3">
                        <FaCheckCircle />
                        { success }
                    </div>
                ) }

                { error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6">
                        { error }
                    </div>
                ) }

                <form
                    onSubmit={ handleSubmit }
                    className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-8"
                >
                    {/* Service Selection */ }
                    <section>
                        <h2 className="text-lg font-semibold mb-4">
                            1. Select a Service
                        </h2>

                        { loadingServices ? (
                            <p>Loading services...</p>
                        ) : services.length === 0 ? (
                            <p className="text-slate-500">
                                No services are currently available.
                            </p>
                        ) : (
                            <div className="grid sm:grid-cols-2 gap-4">
                                { services.map( ( service ) => (
                                    <button
                                        type="button"
                                        key={ service._id }
                                        onClick={ () => setSelectedService( service._id ) }
                                        className={ `text-left p-4 rounded-xl border-2 transition ${ selectedService === service._id
                                            ? "border-indigo-600 bg-indigo-50"
                                            : "border-slate-200 hover:border-indigo-300"
                                            }` }
                                    >
                                        <h3 className="font-semibold text-slate-800">
                                            { service.name }
                                        </h3>

                                        <p className="text-sm text-slate-500 mt-1">
                                            { service.duration } minutes
                                        </p>

                                        <p className="text-indigo-600 font-semibold mt-2">
                                            ₹{ service.price }
                                        </p>
                                    </button>
                                ) ) }
                            </div>
                        ) }
                    </section>

                    {/* Date Selection */ }
                    <section>
                        <h2 className="text-lg font-semibold mb-4">
                            2. Select a Date
                        </h2>

                        <input
                            type="date"
                            value={ selectedDate }
                            min={ minDate }
                            onChange={ ( e ) => setSelectedDate( e.target.value ) }
                            required
                            className="w-full sm:w-1/2 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </section>

                    {/* Time Selection */ }
                    <section>
                        <h2 className="text-lg font-semibold mb-4">
                            3. Select a Time Slot
                        </h2>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            { [
                                "09:00 AM",
                                "10:00 AM",
                                "11:00 AM",
                                "12:00 PM",
                                "02:00 PM",
                                "03:00 PM",
                                "04:00 PM",
                                "05:00 PM",
                            ].map( ( time ) => (
                                <button
                                    type="button"
                                    key={ time }
                                    onClick={ () => setSelectedTime( time ) }
                                    className={ `flex items-center justify-center gap-2 p-3 rounded-lg border transition ${ selectedTime === time
                                        ? "bg-indigo-600 text-white border-indigo-600"
                                        : "border-slate-200 text-slate-700 hover:border-indigo-500"
                                        }` }
                                >
                                    <FaClock size={ 13 } />
                                    { time }
                                </button>
                            ) ) }
                        </div>
                    </section>

                    {/* Reason */ }
                    <section>
                        <h2 className="text-lg font-semibold mb-4">
                            4. What's the purpose of your appointment?
                        </h2>

                        <textarea
                            value={ reason }
                            onChange={ ( e ) => setReason( e.target.value ) }
                            placeholder="Briefly describe what you'd like to discuss..."
                            rows="4"
                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                        />
                    </section>

                    {/* Summary */ }
                    <div className="bg-slate-50 rounded-xl p-5">
                        <h3 className="font-semibold mb-3">Booking Summary</h3>

                        <p className="text-sm text-slate-600">
                            Service: {
                                services.find( ( s ) => s._id === selectedService )?.name
                                || "Not selected"
                            }
                        </p>

                        <p className="text-sm text-slate-600 mt-2">
                            Date: { selectedDate || "Not selected" }
                        </p>

                        <p className="text-sm text-slate-600 mt-2">
                            Time: { selectedTime || "Not selected" }
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={
                            !selectedService ||
                            !selectedDate ||
                            !selectedTime ||
                            submitting
                        }
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition"
                    >
                        { submitting ? "Booking..." : "Confirm Appointment" }
                    </button>
                </form>
            </div>
        </div>
    );
}

export default BookAppointment;
