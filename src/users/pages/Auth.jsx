import React from 'react'
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { googleloginApi, loginApi, registerApi } from '../../services/allApi';
 import { ToastContainer, toast } from 'react-toastify';
 import { Bounce } from 'react-toastify';
 import { GoogleLogin } from '@react-oauth/google';
 import { jwtDecode } from "jwt-decode";
import { useNavigate } from 'react-router-dom';
function Auth({register}) {
  console.log(register);
  const navigate=useNavigate()
  // to hold userdetails frfom the form
  const [userDetails,setuserDetails]=React.useState({
    username:"",
    email:"",
    password:""
  })
  const handleRegister=async()=>{
    console.log(userDetails);
    if (userDetails.username&&userDetails.email&&userDetails.password) {
      
    
    try {
      const response=await registerApi(userDetails)
      console.log(response);
      if (response.status===201) {
        alert(response.data.message)
        setTimeout(() => {
          navigate("/login")
        }, 1000);
        setuserDetails({
          username:"",
          email:"",
          password:""
        })
        }
       else {
        alert("User Registration failed")
      }
    } catch (error) {
      console.log("Registration error",error);
      console.log(error.response.data);
      alert(error.response.data.message)
      
      
    }
    }
    else{
      alert("please fill the form")
    }
  }
  const handleLogin=async()=>{
    console.log(userDetails);
    if (userDetails.email&&userDetails.password) {
      
    
    try {
      const response=await loginApi(userDetails)
      console.log(response);
      if (response.status===200) {
        sessionStorage.setItem("token",response.data.token)
        sessionStorage.setItem("existingUser",JSON.stringify(response.data.existingUser))
        alert(response.data.message)
      } else {
        alert("Login failed")
      }
      if (response.data.existingUser.role=="user") {
        setTimeout(() => {
          navigate("/")
        }, 1000);
         setuserDetails({
          username:"",
          email:"",
          password:""
        })
      }
      else if (role === "doctor") {
  navigate("/doctor-dashboard");
} else {
        setTimeout(() => {
          navigate("/admin-home")
        }, 1000);
      }
    } catch (error) {
      console.log("Registration error",error);
      console.log(error.response.data);
      alert(error.response.data.message)
     
      
    }
    }
    else{
      // alert("please fill the form")
      toast.success('🦄 Wow so easy!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
    }
  }
  const handleGoogleLogin=async(credential)=>{
    console.log(credential);
    
   

    const decoded = jwtDecode(credential.credential);
    console.log(decoded);
    try {
      const response=await googleloginApi({
        email:decoded.email,
        password:"googlepswd",
        username:decoded.name,
        profile:decoded.picture
      });
      console.log(response);
      sessionStorage.setItem("token",response.data.token)
        sessionStorage.setItem("existingUser",JSON.stringify(response.data.existingUser))
      alert("Google login successful!");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Google login failed");
    }
    
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-10">
        <div className="text-center">
          <div className="mx-auto h-20 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-lg mb-6">
            <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">
            {register ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-gray-600 text-lg">
            {register ? "Join us today" : "Sign in to your account"}
          </p>
        </div>
        
        <form className="max-w-sm mx-auto space-y-6">
          {
            register && <div>
              <div className="mb-2 block">
                <Label htmlFor="username1" className="text-sm font-semibold text-gray-700">Username</Label>
              </div>
              <TextInput onChange={e=>setuserDetails({...userDetails,username:e.target.value})} id="username1" type="text" placeholder="Enter your name" required 
              className="!rounded-2xl !py-4 !px-12 !border-2 !border-gray-200 focus:!border-purple-500 focus:!ring-4 focus:!ring-purple-100 !shadow-sm hover:!shadow-md !transition-all !duration-300 !text-lg" />
            </div>
          }
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email1" className="text-sm font-semibold text-gray-700">Your email</Label>
            </div>
            <TextInput  onChange={e=>setuserDetails({...userDetails,email:e.target.value})} id="email1" type="email" placeholder="name@flowbite.com" required 
            className="!rounded-2xl !py-4 !px-12 !border-2 !border-gray-200 focus:!border-purple-500 focus:!ring-4 focus:!ring-purple-100 !shadow-sm hover:!shadow-md !transition-all !duration-300 !text-lg" />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password1" className="text-sm font-semibold text-gray-700">Your password</Label>
            </div>
            <TextInput onChange={e=>setuserDetails({...userDetails,password:e.target.value})} id="password1" type="password" required 
            className="!rounded-2xl !py-4 !px-12 !border-2 !border-gray-200 focus:!border-purple-500 focus:!ring-4 focus:!ring-purple-100 !shadow-sm hover:!shadow-md !transition-all !duration-300 !text-lg" />
          </div>
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-sm text-gray-600 font-medium hover:text-gray-900 cursor-pointer">Remember me</Label>
            </div>
            <a href="#" className="text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors">Forgot Password?</a>
          </div>
          
          {register ? (
            <Button type="button" onClick={handleRegister} className="!w-full !bg-gradient-to-r !from-purple-600 !to-blue-600 hover:!from-purple-700 hover:!to-blue-700 !font-bold !py-4 !px-6 !rounded-2xl !text-lg !shadow-xl hover:!shadow-2xl hover:!-translate-y-1 !transition-all !duration-300">
              Register
            </Button>
          ) : (
            <Button type="button" onClick={handleLogin} className="!w-full !bg-gradient-to-r !from-purple-600 !to-blue-600 hover:!from-purple-700 hover:!to-blue-700 !font-bold !py-4 !px-6 !rounded-2xl !text-lg !shadow-xl hover:!shadow-2xl hover:!-translate-y-1 !transition-all !duration-300">
              Login
            </Button>
          )}
          
          <div className="relative pt-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">Or continue with</span>
            </div>
          </div>
          
          <div className="pt-6">
            <GoogleLogin
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                handleGoogleLogin(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />
          </div>
          
          <div className="text-center pt-6">
            {register ? (
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <a href="/login" className="font-semibold text-purple-600 hover:text-purple-700 transition-colors">Sign in</a>
              </p>
            ) : (
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="/register" className="font-semibold text-purple-600 hover:text-purple-700 transition-colors">Create one</a>
              </p>
            )}
          </div>
        </form>
      </div>
      
      <ToastContainer 
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  )
}

export default Auth