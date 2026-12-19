
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCalendarCheck } from "react-icons/fa";

function Register ()
{
    const navigate = useNavigate();

    const [ formData, setFormData ] = useState( {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    } );

    const [ loading, setLoading ] = useState( false );
    const [ error, setError ] = useState( "" );
    const [ success, setSuccess ] = useState( "" );

    // Update form data whenever the user types
    const handleChange = ( e ) =>
    {
        const { name, value } = e.target;

        setFormData( ( prev ) => ( {
            ...prev,
            [ name ]: value,
        } ) );
    };

    // Handle form submission
    const handleSubmit = async ( e ) =>
    {
        e.preventDefault();

        setError( "" );
        setSuccess( "" );

        // Frontend validation
        if ( formData.password !== formData.confirmPassword )
        {
            setError( "Passwords do not match." );
            return;
        }

        if ( formData.password.length < 6 )
        {
            setError( "Password must contain at least 6 characters." );
            return;
        }

        try
        {
            setLoading( true );

            // Send registration request to backend
            const response = await fetch(
                `${ import.meta.env.VITE_API_URL || "https://slotify-api-envv.onrender.com" }/api/auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify( {
                        name: formData.name,
                        email: formData.email,
                        password: formData.password,
                    } ),
                }
            );

            const data = await response.json();

            if ( !response.ok )
            {
                throw new Error( data.message || "Registration failed." );
            }

            setSuccess( "Account created successfully!" );

            // Redirect to login after successful registration
            setTimeout( () =>
            {
                navigate( "/login" );
            }, 1000 );

        } catch ( err )
        {
            setError( err.message || "Something went wrong." );
        } finally
        {
            setLoading( false );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                {/* Logo */ }
                <Link to="/" className="flex items-center justify-center gap-2 mb-8">
                    <FaCalendarCheck className="text-3xl text-indigo-600" />
                    <span className="text-2xl font-bold text-slate-800">
                        Slotify
                    </span>
                </Link>

                {/* Heading */ }
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Create Account
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Get started with smarter appointment booking.
                    </p>
                </div>

                {/* Feedback messages */ }
                { error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                        { error }
                    </div>
                ) }

                { success && (
                    <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-4 text-sm">
                        { success }
                    </div>
                ) }

                {/* Registration form */ }
                <form onSubmit={ handleSubmit } className="space-y-5">

                    {/* Name */ }
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={ formData.name }
                            onChange={ handleChange }
                            placeholder="Enter your full name"
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Email */ }
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={ formData.email }
                            onChange={ handleChange }
                            placeholder="Enter your email"
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Password */ }
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={ formData.password }
                            onChange={ handleChange }
                            placeholder="Create a password"
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Confirm Password */ }
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={ formData.confirmPassword }
                            onChange={ handleChange }
                            placeholder="Confirm your password"
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Submit */ }
                    <button
                        type="submit"
                        disabled={ loading }
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 rounded-lg transition"
                    >
                        { loading ? "Creating Account..." : "Create Account" }
                    </button>

                </form>

                {/* Login link */ }
                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?{ " " }
                    <Link
                        to="/login"
                        className="text-indigo-600 font-semibold hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
