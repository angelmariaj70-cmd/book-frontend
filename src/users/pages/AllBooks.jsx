


import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { viewAllBookApi } from '../../services/allApi'
import { useContext } from 'react'
import { searchContext } from '../../context/SearchContextShare'
import { Button } from 'flowbite-react'

function AllBooks() {

  const {searchKey, setSearchKey} = useContext(searchContext)
  console.log(searchKey);
  
  const [category, setCategory] = useState("")
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
const [dummydata,setDummyData]=React.useState([])
const [dummybook,setDummyBook]=React.useState([])
  // API call
  const viewAllBooks = async (token) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }

      const response = await viewAllBookApi(reqHeader)
      console.log("API Response:", response.data)

      setAllBooks(response.data.viewBook)
      setDummyData(response.data.viewBook)
setAllBooks(response.data.books)
setDummyData(response.data.books)
    } catch (error) {
      console.log("API Error:", error)
    }
  }

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token")
    setToken(storedToken)

    if (storedToken) {
      viewAllBooks(storedToken)
    }
  }, [])

  // ✅ FIXED
  const handleFilter = (fltr) => {
    
    console.log(fltr)
    if (fltr=="") {
      setAllBooks(dummydata)
    }
    else{
    setAllBooks(dummydata.filter(item=>item.category==fltr))
   
    }
  }
  const handleSearch = () => {
  const result = dummydata.filter((item) =>
    item.title.toLowerCase().includes(searchKey.toLowerCase())
  )
  setAllBooks(result)
}

  return (
    <div className='min-h-screen bg-gray-100'>
      <Header />

      {
        token ? (
          <>
            <div className="text-center py-10">
              <h1 className="text-3xl font-serif">Collections</h1>
            </div>

            {/* SEARCH */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center bg-white shadow px-4 py-2 rounded w-96">
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                  className="w-full outline-none"
                />
               <Button onClick={() => handleSearch()}>🔍</Button>
                <i className="fa-solid fa-magnifying-glass text-gray-500"></i>
              </div>
            </div>

            {/* ✅ FIXED LAYOUT */}
            <div className="flex px-6">

              {/* FILTER */}
              <div className="w-64 bg-white shadow rounded p-4 h-fit">
                <h2 className="text-xl font-semibold mb-4">Filters</h2>

                <div className="space-y-2">

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Literary Fiction")} />
                    Literary Fiction
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Philosophy")} />
                    Philosophy
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Thriller")} />
                    
                    Thriller
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Romance")} />
                    Romance
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Horror")} />
                    Horror
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Auto/Biography")} />
                    Auto/Biography
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Self-Help")} />
                    Self-Help
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("Politics")} />
                    Politics
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="category" onClick={() => handleFilter("")} />
                    No-filter
                  </label>

                </div>
              </div>

              {/* BOOKS */}
              <div className="flex flex-wrap justify-center flex-1">

                {
                  allBooks && allBooks.length > 0 ?
                    allBooks.map((item, index) => (
                      <Link to={`/viewbook/${item._id}`} key={index}>
                        <div className="w-60 m-4 text-center bg-white shadow rounded p-3">

                          <img
                            src={item.imageUrl}
                            alt=""
                            className="h-40 w-full object-cover"
                          />

                          <h5 className="text-lg font-bold mt-2">
                            {item.title}
                          </h5>

                          <p>₹{item.price}</p>

                        </div>
                      </Link>
                    ))
                    :
                    <p className="text-red-500">No books available</p>
                }

              </div>

            </div>
          </>
        ) : (
          <div className="text-center mt-20">
            <h2 className="text-xl mb-4">Please login to view books</h2>
            <Link
              to="/login"
              className="bg-blue-700 text-white px-6 py-2 rounded"
            >
              Go to Login
            </Link>
          </div>
        )
      }

    </div>
  )
}

export default AllBooks