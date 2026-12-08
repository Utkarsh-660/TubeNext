import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoginState } from "./store/authSlice.js";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
const dispatch=useDispatch()
const navigate=useNavigate()
const loading=useSelector((state)=>state.auth.loading)
const error=useSelector((state)=>state.auth.error);

  const onSubmit = async(data) => {
    const {identifier,password}=data;
    dispatch(setLoginState({loading:true,user:null,error:null}))
    console.log(data)
  
    
    
try {
  const response=await fetch("http://localhost:8000/api/v1/auth/Login",
    {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      credentials:"include",
      body:JSON.stringify({
        identifier,
        password
      })
    }
  )
 
  const result=await response.json();
  console.log(response)
  console.log(response.status);
  console.log(data);
  console.log(response.ok)
   if(!response.ok){
    throw new Error(result.message || "Login failed");
  }
 
  console.log(result);
  dispatch(setLoginState({loading:false,user:result.data,error:null}))
  navigate("/Home");

  
} catch (err) {
  console.log("Something went wrong while sending the request",err);
  dispatch(setLoginState({loading:false,user:null,error:err.message||"Login failed"}))


  
}
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 pt-24 pb-12">
      <div className="w-full max-w-md bg-neutral-900/60 border border-neutral-800 rounded-2xl p-8 backdrop-blur-sm">
        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-white">Welcome back</h2>
          <p className="text-sm text-neutral-400 mt-1">Sign in to your TubeNext account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">Email or Username</label>
            <input
              type="text"
              placeholder="you@example.com"
              {...register("identifier", {
                required: "Email or username is required",
              })}
              className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                errors.identifier ? "border-red-500 focus:border-red-500" : "border-neutral-800 focus:border-neutral-500"
              }`}
            />
            {errors.identifier && (
              <p className="text-xs text-red-500 mt-1">{errors.identifier.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
              })}
              className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                errors.password ? "border-red-500 focus:border-red-500" : "border-neutral-800 focus:border-neutral-500"
              }`}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-white text-black font-semibold py-2.5 rounded-xl hover:bg-neutral-200 transition-colors duration-200 text-sm cursor-pointer"
          >
            Sign In
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-neutral-400 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-white hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
