import React, { useEffect, useState } from 'react'
import { FaEye } from "react-icons/fa";
import { getBookApi, makePaymentApi } from '../../services/allApi'; // ✅ import added
import { useParams } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';

function Viewbook() {

  const [Books, setAllBooks] = useState({})
  const { id } = useParams()

  // API call
  const getBook = async (id, token) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }

      const response = await getBookApi(id, reqHeader)
      setAllBooks(response.data.Book)

    } catch (error) {
      console.log("API Error:", error)
    }
  }

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token")

    if (storedToken && id) {
      getBook(id, storedToken)
    }
  }, [id])

  // ✅ PAYMENT FUNCTION
  const handlepayment = async () => {
    try {
      const stripe = await loadStripe('pk_test_51TPyZeR8gdAiCQ5w4y3IW3rxAZ6jWtXk9MYLXHGcHSU2gCV5TKv8jc9xtL7QVtinKaz8OJGAN40FCq7uulu211Vw00jnlnrUbh')

      const token = sessionStorage.getItem("token")

      const reqHeader = {
        Authorization: `Bearer ${token}`, // ✅ fixed
      }

      const reqBody = {
        bookDetails: Books
      }

      const response = await makePaymentApi(Books._id, reqBody, reqHeader) // ✅ _id used

      console.log(response)

      // OPTIONAL: redirect to Stripe checkout
      // if (response.data?.id) {
      //   stripe.redirectToCheckout({
      //     sessionId: response.data.id
      //   })
      // }
     const checkoutUrl = response.data.session.url;
window.location.href = checkoutUrl;

    } catch (error) {
      console.log("Payment Error:", error)
    }
  }

  return (
    <div>
      <div className="max-w-6xl mx-auto bg-white border p-10 flex gap-12 relative">

        <FaEye className="absolute right-6 top-6 text-gray-500" />

        {/* Image */}
        <div className="w-[280px]">
          <img src={Books?.imageUrl} className="w-full" />
        </div>

        {/* Details */}
        <div className="flex-1">

          <h1 className="text-2xl font-serif text-center mb-2">
            {Books?.title}
          </h1>

          <p className="text-blue-500 text-center mb-8">
            {Books?.author}
          </p>

          <div className="grid grid-cols-2 gap-y-3 text-gray-700 mb-6">

            <p><span className="font-semibold">Publisher :</span> {Books?.publisher}</p>
            <p><span className="font-semibold">Language :</span> {Books?.language}</p>
            <p><span className="font-semibold">Seller Mail :</span> neel@gmail.com</p>
            <p><span className="font-semibold">Pages :</span> {Books?.noofpages}</p>
            <p><span className="font-semibold">Price :</span> ${Books?.price}</p>
            <p><span className="font-semibold">ISBN :</span> {Books?.isbn}</p>

          </div>

          <p className="text-gray-700 mb-10">
            {Books?.abstract}
          </p>

          <div className="flex justify-end gap-4">

            <button className="bg-blue-700 text-white px-5 py-2 rounded">
              ⏪ Back
            </button>

            <button
              onClick={handlepayment}
              className="bg-green-700 text-white px-5 py-2 rounded"
            >
              Buy ${Books?.price || 0}
            </button>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Viewbook