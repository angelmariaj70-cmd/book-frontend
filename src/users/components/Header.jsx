import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {

  const [token,setToken]=React.useState("")
  const [userDetails,setuserDetails]=React.useState({})

  useEffect(()=>{
    const storedToken = sessionStorage.getItem("token")
    const storedUser = sessionStorage.getItem("existingUser")

    setToken(storedToken)

    if(storedUser){
      setuserDetails(JSON.parse(storedUser))
    }

  },[])

  const navigate = useNavigate()

  const handleLogout = () => {
    sessionStorage.clear()
    setToken("")
    navigate('/login')
  }

  return (
    <div>

      {/* Top Navbar */}
      <div className="flex justify-between items-center px-6 md:px-12 py-4 bg-white/80 backdrop-blur-sm shadow-xl border-b border-white/50 sticky top-0 z-50">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={()=>navigate('/')}>
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
            <img src="/book.png" className="w-8 drop-shadow-md" />
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-[#0b1c3d] to-purple-600 bg-clip-text text-transparent group-hover:translate-x-2 transition-all duration-300">Book Store</h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {token ? (
            <>
              <div className="hidden md:flex items-center gap-3 bg-gradient-to-r from-purple-50 to-blue-50 px-4 py-2 rounded-2xl shadow-md backdrop-blur-sm border border-purple-100">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">{userDetails?.username?.charAt(0)?.toUpperCase()}</span>
                </div>
                <span className="text-[#0b1c3d] font-semibold text-lg">
                  Hi, {userDetails?.username}
                </span>
              </div>

              <button 
                onClick={handleLogout}
                className="group relative bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:from-red-600 hover:to-red-700 transition-all duration-300 overflow-hidden"
              >
                <span className="flex items-center gap-2">
                  Logout
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </span>
              </button>
            </>
          ) : (
            <button 
              onClick={()=>navigate('/login')}
              className="group relative bg-gradient-to-r from-[#0b1c3d] to-purple-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:from-[#0b1c3d]/90 hover:to-purple-700 transition-all duration-300 overflow-hidden"
            >
              <span className="flex items-center gap-2">
                Login
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14" />
                </svg>
              </span>
            </button>
          )}

        </div>

      </div>

      {/* Menu */}
      <div className="bg-gradient-to-r from-[#0b1c3d] to-purple-900 text-white flex justify-center gap-6 md:gap-10 py-3 text-sm md:text-base shadow-2xl backdrop-blur-sm">
        <Link to="/" className="group relative px-4 py-2 rounded-2xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 font-semibold">
          Home
          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link to="/books" className="group relative px-4 py-2 rounded-2xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 font-semibold">
          Books
          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link to="/careers" className="group relative px-4 py-2 rounded-2xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 font-semibold">
          Careers
          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-full transition-all duration-300"></span>
        </Link>
        <Link to="/contact" className="group relative px-4 py-2 rounded-2xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 font-semibold">
          Contact
          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-full transition-all duration-300"></span>
        </Link>
      </div>

    </div>
  )
}

export default Header