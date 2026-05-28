import React from 'react'

function Contact() {
  return (
    <div>
       <div className="px-20 mt-10">

      <h1 className="text-3xl text-center mb-10">
        Contacts
      </h1>

      <div className="grid grid-cols-2 gap-10">

        {/* Form */}

        <div className="bg-gray-100 p-6">

          <input
            placeholder="Name"
            className="w-full mb-4 p-2"
          />

          <input
            placeholder="Email"
            className="w-full mb-4 p-2"
          />

          <textarea
            placeholder="Message"
            className="w-full mb-4 p-2"
          />

          <button className="bg-[#0b1c3d] text-white w-full py-2">
            Send
          </button>

        </div>


        {/* Map */}

        <iframe
          src="https://maps.google.com/maps?q=kochi&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-[350px]"
        />

      </div>

    </div>
    </div>
  )
}

export default Contact
