import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode"
import axios from "axios"

const SignInPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showConfirmPassword,setShowConfirmPassword] = useState(false);
    const [showPassword,setShowPassword] = useState(false)
    const [userName, setUserName ]  = useState(null)

    console.log(window.location.origin);
    let token = null;

    const navigate = useNavigate();
    const user = {
        userName,
        email,
        password
    };

    const registerUser = async ()=>{
       try {

        if (password != confirmPassword){
             alert("Passwords do not match!");
            
            return;
        }
         const res = await axios.post("http://localhost:4000/api/v1/users/register",user);
         console.log(res.data);
           navigate("/")
       } catch (error) {
            console.log(error);    
       }
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        registerUser()
        console.log('Submitting form with:', { email, password,userName });
    };

   
    const handleGoogleLogin = () => {
       
        console.log('Google Login Button Clicked');
        alert('Google Login Flow Initiated.');
    };

    return (
        <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white shadow-xl rounded-lg px-8 pt-6 pb-8 mb-4">

                    {/* Header/Branding */}
                    <div className="mb-6 text-center">
                       <div className='capitalize text-4xl font-bold font-serif  text-indigo-600 my-2'>men's wear</div>
                        <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
                            Sign in to your account
                        </h2>
                    </div>

                    {/* Google Sign-In Button */}
                    <div className="mb-6">
                        <GoogleLogin
                          onSuccess={(credentialResponse)=>{
                            token = credentialResponse.credential;
                            const user = jwtDecode(token)
                          //  const {googleId,name,email,picture,email_verified} = user
                          //   const userObj = {
                          //     googleId,
                          //     name,
                          //     email,
                          //     picture,
                          //     email,
                          //     email_verified
                          //   }
                          //   localStorage.setItem("gooleAuth",userObj)
                            if(user){
                              navigate("/")
                            }
                          }}
                          onError={()=>{
                            console.log("Login Failed !");
                            
                          }}
                        />
                    </div>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    {/* Email/Password Form */}
                    <form onSubmit={handleFormSubmit}>


                            {/* username Field */}
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                User Name
                            </label>
                            <input
                                id="userName"
                                name="userName"
                                type="text"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                autoComplete="userName"
                                required
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Enter Your Name"
                            />
                        </div>
                        
                        {/* Email Field */}
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="you@example.com"
                            />
                        </div>
                        
                        {/* Password Field */}
                        <div className="mb-2">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                             <div className="appearance-none  w-full px-3 py-2 border 
                         border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none 
                         focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm flex justify-between items-center">
                             <input
                                id="password"
                                name="password"
                                type={showPassword ? "text": "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                                className="appearance-none  w-full px-3 py-2 
                                          rounded-md  placeholder-gray-400 focus:outline-none 
                                        focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="••••••••"
                            />
                              {showPassword ? (<FaEyeSlash className="inline ml-2 cursor-pointer" onClick={() => setShowPassword(false)} />) :
                              (<FaEye className="inline ml-2 cursor-pointer" onClick={() => setShowPassword(true)} />)}
                         </div>
                        </div>

                        <div className="mb-2">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Confirm Password
                            </label>
                         <div className="appearance-none  w-full px-3 py-2 border 
                         border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none 
                         focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm flex justify-between items-center">
                             <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? "text": "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                                className="appearance-none  w-full px-3 py-2 
                          rounded-md  placeholder-gray-400 focus:outline-none 
                         focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="••••••••"
                            />
                              {showConfirmPassword ? (<FaEyeSlash className="inline ml-2 cursor-pointer" onClick={() => setShowConfirmPassword(false)} />) :
                              (<FaEye className="inline ml-2 cursor-pointer" onClick={() => setShowConfirmPassword(true)} />)}
                         </div>
                        </div>

                        {/* Remember Me / Forgot Password */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" 
                                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                                    Forgot your password?
                                </a>
                            </div>
                        </div>

                        {/* Sign In Button */}
                        <div>
                            <button type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                            >
                                Sign in
                            </button>
                        </div>

                    </form>
                </div>
                
                <p className="text-center text-gray-500 text-xs">
                    Don't have an account? 
                    <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                        Sign up
                    </a>
                </p>

            </div>
        </div>
    );
};

export default SignInPage;