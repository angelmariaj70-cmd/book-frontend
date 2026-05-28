import React from 'react'
import AdminSidebar from './AdminSidebar'
import { Label, Radio } from "flowbite-react";
import { Card } from "flowbite-react";
import { deleteBookApi, getAllBookApi } from '../../services/allApi';
import { useEffect } from 'react';
import { MdDelete, MdEdit } from "react-icons/md";
function AdminHome() {
//   const [books,setBooks]=React.useState([])
//     const getAllBooks=async()=>{
//       const token=sessionStorage.getItem("token");
//       const reqHeader={
//         Authorization:`Bearer ${token}`,
//       }
//       try {
//         const response=await getAllBookApi(reqHeader)
//         console.log(response);
//         setBooks(response.data.books)
        
//       } catch (error) {
//         console.log(error);
        
//       }
//     }
//   return (
//     <div>
     
//       <div className='flex'>
//       <div className='w-60 h-screen bg-amber-100'> 
//            <div className="flex max-w-md flex-col gap-4 mt-64 mx-8"  >
//       <div className="flex items-center gap-2">
//         <Radio id="united-state" name="countries" value="USA" defaultChecked />
//         <Label htmlFor="united-state">Home</Label>
//       </div>
//       <div className="flex items-center gap-2">
//         <Radio id="germany" name="countries" value="Germany" />
//         <Label htmlFor="germany">All Books</Label>
//       </div>
//       <div className="flex items-center gap-2">
//         <Radio id="spain" name="countries" value="Spain" />
//         <Label htmlFor="spain">Careers</Label>
//       </div>
//       <div className="flex items-center gap-2">
//         <Radio id="uk" name="countries" value="United Kingdom" />
//         <Label htmlFor="uk">Settings</Label>
//       </div>
     
//     </div>
//       </div>
//       <AdminSidebar/>
//     <div className='flex items-start gap-2 mt-1.5'>
//         <Card href="#" className="max-w-sm mx-3 bg-blue-500">
//       <h5 className="text-2xl  ">
//        Total No Of Books
//       </h5>
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//     100
//       </h5>
//     </Card>
//      <Card href="#" className="max-w-sm mx-3">
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//      <Card href="#" className="max-w-sm mx-3">
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//     </div>
//       </div>
//       <div>
//     <div>
      
//     </div>
//       </div>
//     </div>
//   )
// }


// export default AdminHome
const [books, setBooks] = React.useState([])

  // 🔹 API call
  const getAllBooks = async () => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    }

    try {
      const response = await getAllBookApi(reqHeader)
      console.log(response);

      setBooks(response?.data?.Book||[]) // ✅ important

    } catch (error) {
      console.log(error);
    }
  }

  // 🔹 useEffect added
  useEffect(() => {
    getAllBooks()
  }, [])
  const handleDelete=async(id)=>{
    const token=sessionStorage.getItem("token");
    const reqHeader={
      Authorization:`Bearer ${token}`,
    };
    try {
      const response=await deleteBookApi(id,reqHeader)
      console.log(response);
      getAllBooks()
      
    } catch (error) {
      console.log(error);
      
    }
  }
  

  return (
    <div>

      <div className='flex'>

        {/* Sidebar */}
        <div className='w-60 h-screen bg-amber-100'>
          <div className="flex max-w-md flex-col gap-4 mt-64 mx-8">
            <div className="flex items-center gap-2">
              <Radio name="menu" defaultChecked />
              <Label>Home</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio name="menu" />
              <Label>All Books</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio name="menu" />
              <Label>Careers</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio name="menu" />
              <Label>Settings</Label>
            </div>
          </div>
        </div>

        <AdminSidebar />

        {/* Right Side */}
        <div className='flex-1 p-4'>

          {/* Top Cards */}
          <div className='flex gap-4 mb-6'>
            <Card className="bg-blue-500 text-white">
              <h5 className="text-xl">Total No Of Books</h5>
              <h5 className="text-2xl font-bold">
                {books.length}
              </h5>
            </Card>

            <Card>
              <h5 className="text-lg font-bold">Info</h5>
              <p>Some other details</p>
            </Card>

            <Card>
              <h5 className="text-lg font-bold">More</h5>
              <p>Additional content</p>
            </Card>
          </div>

          {/* 🔥 Books Grid Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
 
            {
              books?.length >0 ? (
                books.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition"
                  >
                    <img
                      src={item.imageUrl}
                      alt="book"
                      className="w-full h-48 object-cover"
                    />

                    <div className="p-3 text-center">
                      <h5 className="text-lg font-bold">
                        {item.title}
                      </h5>

                      {/* <button className="mt-2 bg-amber-500 text-white px-3 py-1 rounded">
                        Approve
                      </button> */}
                      <div className="flex justify-center gap-4 mt-3">

  {/* Edit Button */}
  <button className=" text-white p-2 rounded-full hover:bg-blue-600">
   ✅
  </button>
 <button className=" text-white p-2 rounded-full hover:bg-blue-600">
   ❎
  </button>
  {/* Delete Button */}
  <button
    onClick={() => handleDelete(item._id)}
    className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
  >
    <MdDelete />
  </button>

</div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-red-500">No books found</p>
              )
            }

          </div>

        </div>

      </div>

    </div>
  )
}

export default AdminHome
