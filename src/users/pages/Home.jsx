import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { viewHomeBookApi } from '../../services/allApi'
function Home() {
  const [token, setToken] = useState("")
    const [allBooks, setAllBooks] = useState([])
    
  
    const viewHomeBooks = async () => {
      try {
        // const reqHeader = {
        //   Authorization: `Bearer ${token}`
        // }
  
        const response = await viewHomeBookApi()
        console.log("API Response:", response.data)
  
       
      setAllBooks(response.data.homeBook)
  
      } catch (error) {
        console.log("API Error:", error)
      }
    }
  
    useEffect(() => {
  const storedToken = sessionStorage.getItem("token")
  setToken(storedToken)

 
  viewHomeBooks()
}, [])
  return (
    <div>
      
      <div className="h-[450px] bg-gray-400 flex flex-col justify-center items-center text-white">
<Header/>
        <h1 className="text-5xl font-semibold">
          Wonderful Gifts
        </h1>

        <p className="mt-2">
          Give your family and friends a book
        </p>

        {/* Search */}

        <div className="mt-6 flex">

          <input
            type="text"
            placeholder="Search Books"
            className="px-4 py-2 w-[300px] rounded-l-full text-black"
          />

          <button className="bg-blue-600 px-4 rounded-r-full">
            🔍
          </button>

        </div>

      </div>



      <div className="text-center mt-16">

        <p className="text-sm text-gray-500">
          NEW ARRIVALS
        </p>

        <h2 className="text-3xl font-semibold">
          Explore Our Latest Collection
        </h2>
<div>

  <div className='flex'>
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
                         </div>
                        
                                            </Link>
                        
                                          ))
                        
                                          :
                        
                                          <p className="text-red-500">No books available</p>
}
  </div>
</div>

        
<Link to={'/allbooks'}>
        <button className="mt-8 bg-blue-700 text-white px-6 py-2">
          Explore More
        </button>
</Link>
      </div>


    

      <div className="grid grid-cols-2 px-20 mt-20 gap-10 items-center">

        <div>

          <p className="text-sm text-gray-500">
            FEATURED AUTHORS
          </p>

          <h2 className="text-3xl font-semibold mb-4">
            Captivates with every word
          </h2>

          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Nesciunt fuga nostrum illum.
          </p>

        </div>

        <img
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a"
          className="rounded-lg"
        />

      </div>
    </div>
  )
}

export default Home