import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import Logo from "../../assets/logo.png"
import axios from "axios"
import { useNavigate,useLocation  } from 'react-router-dom';

function LoginPage() {
  // const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword,setShowConfirmPassword] = useState(false);
  const [error,setError] = useState("")
  const [loading, setLoading] = useState(false)


    const navigate = useNavigate();
    const location = useLocation();

  const from = location.state?.from?.pathname || "/home";

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    setError("")

    if (login.password === confirmPassword) {
      console.log("✅ Password confirmed:", login);
    } else {
      console.log("❌ Passwords do not match!");
    }
    try {

      const response = await axios.post("http://localhost:4000/api/v1/users/login",login,{
        headers:{
          "Content-Type":"application/json",
        }
      })


      const {token,user} = response.data
      localStorage.setItem("token",token)
      localStorage.setItem("user",user)

      navigate(from,{replace:true})

    } catch (error) {
      
      setError(error.response?.data?.message || "login failed");
      
    }finally{
      setLoading(false)
    }

  };

  return (
    <div className="h-screen w-screen flex justify-center items-center ">
      <div className="flex items-center flex-col gap-20 border-brown-500 h-[85%] bg-white  p-10 rounded-lg shadow-lg">
        <div className="text-4xl flex flex-col "><img src={Logo} alt="Logo" className='h-[100px]' />
        <h1>Men's Wear</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <div>

            {
              error && (
                <p className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</p>
              )
            }

            <label htmlFor="email" className='mr-2'>Email</label>
            <input
              className='italic text-xs p-2 outline-none '
              type="text"
              id="email"
              placeholder="Email"
              value={login.email}
              onChange={(e) =>
                setLogin((obj) => ({ ...obj, email: e.target.value }))
              }
            />
          </div>

          <div>
            <label htmlFor="password" className='mr-2'>Password</label>
            <input
            className='italic text-xs p-2 outline-none '
               type={showPassword ? "text": "password"}
              id="password"
              placeholder="Password"
              value={login.password}
              onChange={(e) =>
                setLogin((obj) => ({ ...obj, password: e.target.value }))
              }
            />
           {showPassword ? (<FaEyeSlash className="inline ml-2 cursor-pointer" onClick={() => setShowPassword(false)} />) :
            (<FaEye className="inline ml-2 cursor-pointer" onClick={() => setShowPassword(true)} />)}
             
                 </div>
          {/* <div>
            <label htmlFor="confirmPassword" className='mr-2'>Confirm Password</label>
            <input
            className='italic text-xs p-2 outline-none '
              type={showConfirmPassword ? "text": "password"}
              id="confirmPassword"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {showConfirmPassword ? (<FaEyeSlash className="inline ml-2 cursor-pointer" onClick={() => setShowConfirmPassword(false)} />) :
            (<FaEye className="inline ml-2 cursor-pointer" onClick={() => setShowConfirmPassword(true)} />)}
          </div> */}

          <button type="submit" className='p-2 bg-blue-700 text-white shadow-lg rounded-lg hover:bg-black cursor-pointer' >
            {
              loading ? "loading in.." : "Login"
            }
          </button>
          <Link to="/register" className='text-blue-700 hover:underline'>Don't have an account? Register</Link>
        </form>
        
      </div>
    </div>
  );
}

export default LoginPage;
