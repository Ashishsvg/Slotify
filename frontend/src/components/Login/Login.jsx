
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCalendarCheck } from "react-icons/fa";

function Login ()
{
    const navigate = useNavigate();

    const [ formData, setFormData ] = useState( {
        email: "",
        password: "",
    } );

    const [ loading, setLoading ] = useState( false );
    const [ error, setError ] = useState( "" );

    const handleChange = ( e ) =>
    {
        const { name, value } = e.target;

        setFormData( ( prev ) => ( {
            ...prev,
            [ name ]: value,
        } ) );
    };

    const handleSubmit = async ( e ) =>
    {
        e.preventDefault();
        setError( "" );

        try
        {
            setLoading( true );

            const response = await fetch(
                `${ import.meta.env.VITE_API_URL || "https://slotify-api-envv.onrender.com" }/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify( formData ),
                }
            );

            const data = await response.json();

            if ( !response.ok )
            {
                throw new Error( data.message || "Login failed." );
            }

            // Store JWT token for authenticated requests
            localStorage.setItem( "token", data.token );
            localStorage.setItem( "user", JSON.stringify( data.user ) )
            localStorage.setItem( "isLoggedIn", true );
            // Redirect after successful login4
            navigate( "/dashboard" );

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
                        Welcome Back
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Login to manage your appointments.
                    </p>
                </div>

                {/* Error */ }
                { error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                        { error }
                    </div>
                ) }

                {/* Login Form */ }
                <form onSubmit={ handleSubmit } className="space-y-5">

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
                            placeholder="Enter your password"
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
                        { loading ? "Logging in..." : "Login" }
                    </button>

                </form>

                {/* Register Link */ }
                <p className="text-center text-sm text-slate-500 mt-6">
                    Don't have an account?{ " " }
                    <Link
                        to="/register"
                        className="text-indigo-600 font-semibold hover:underline"
                    >
                        Create Account
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
