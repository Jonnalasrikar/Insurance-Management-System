import { useState } from "react";
import PasswordInput from "../shared/PasswordInput.jsx";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
        role: "user"
    });
    const navigate = useNavigate();

    const EmailRe = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    const PhoneRe = /^[\+]?[1-9][\d]{0,15}$/;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSignup = (e) => {
        e.preventDefault();

        // Validation
        if (!formData.firstName.trim()) {
            toast.error("Please enter your first name");
            return;
        }
        if (!formData.lastName.trim()) {
            toast.error("Please enter your last name");
            return;
        }
        if (!EmailRe.test(formData.email)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!formData.password || formData.password.length < 6) {
            toast.error("Password must be at least 6 characters long");
            return;
        }
        if (!PhoneRe.test(formData.phone)) {
            toast.error("Please enter a valid phone number");
            return;
        }

        // Here you would typically send data to your backend
        console.log("Signup data:", formData);
        toast.success("Account created successfully! Please sign in.");
        navigate("/login");
        
        // Reset form
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            phone: "",
            role: "user"
        });
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="flex w-full max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                
                {/* Left Side - Blue with Insurance MS */}
                <div className="w-1/2 bg-blue-600 flex items-center justify-center p-6">
                    <div className="text-center text-white">
                        <h1 className="text-2xl font-bold mb-2">Insurance MS</h1>
                        <p className="text-blue-100 text-sm">Your trusted partner</p>
                    </div>
                </div>

                {/* Right Side - Signup Form */}
                <div className="w-1/2 p-6">
                    <div className="text-center">
                        <p className="font-bold text-blue-700">Sign Up</p>
                        <p className="text-gray-500">Create your account!</p>
                    </div>
                    
                    <div className="w-full">
                        {/* Signup Form */}
                        <div className="space-y-4">
                            <form onSubmit={handleSignup} className="space-y-4">
                                {/* Name Fields */}
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                                            placeholder="First Name"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                                            placeholder="Last Name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                                        placeholder="Enter your phone"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Password
                                    </label>
                                    <PasswordInput
                                        value={formData.password}
                                        onChange={(e) => handleInputChange({target: {name: 'password', value: e.target.value}})}
                                        placeholder="Enter your password"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Role
                                    </label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                                    >
                                        <option value="user">Customer</option>
                                        <option value="agent">Insurance Agent</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium text-sm"
                                >
                                    Create Account
                                </button>
                            </form>

                            <div className="text-center">
                                <p className="text-xs text-gray-600">
                                    Already have an account?{" "}
                                    <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                                        Sign in here
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;