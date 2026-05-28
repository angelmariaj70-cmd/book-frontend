import React, { useEffect, useState } from "react";
import { Label } from "flowbite-react";
import { addBookApi, updateUserProfile } from "../../services/allApi";
import { serverurl } from "../../services/serverUrl";
import EditProfile from "./EditProfile";

export default function Profile() {

  const [bookDetails, setBookDetails] = React.useState({
    title: "",
    author: "",
    noofpages: "",
    price: "",
    category: "",
    dprice: "",
    publisher: "",
    abstract: "",
    language: "",
    imageUrl: "",
    isbn: "",
    userMail: "",
    uploadedImages: [],
  });

  const [userdetails, setUserDetails] = React.useState({
    id: "",
    username: "",
    password: "",
    cpassword: "",
    bio: "",
    profile: "",
  });

  useEffect(() => {
    const storedUser = sessionStorage.getItem("existingUser");

    if (storedUser) {
      const userData = JSON.parse(storedUser);

      setUserDetails({
        id: userData?._id || "",
        username: userData?.username || "",
        password: userData?.password || "",
        bio: userData?.bio || "",
        profile: userData?.profile || "",
      });
    }
  }, []);

  const handleUpdate = async () => {
    const { id, username, password, cpassword, bio, profile } = userdetails;

    if (password && password !== cpassword) {
      alert("Password Mismatch");
      return;
    }

    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const reqBody = new FormData();

    if (username) reqBody.append("username", username);
    if (password) reqBody.append("password", password);
    if (bio) reqBody.append("bio", bio);

    if (profile instanceof File) {
      reqBody.append("profile", profile);
    }

    try {
      const response = await updateUserProfile(id, reqBody, reqHeader);

      alert(response.data.message);

      sessionStorage.setItem(
        "existingUser",
        JSON.stringify(response.data.updateProfile)
      );

      setUserDetails(response.data.updateProfile);
      setOpen(false);

    } catch (err) {
      console.log(err);
    }
  };

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("sell");
  const [preview, setPreview] = React.useState("");
  const [previewList, setPreviewList] = React.useState([]);

  // ✅ FIXED ADD BOOK
  const handleAddBook = async () => {
    const {
      title,
      author,
      noofpages,
      imageUrl,
      price,
      dprice,
      publisher,
      language,
      isbn,
      category,
      uploadedImages,
    } = bookDetails;

    if (
      title &&
      author &&
      noofpages &&
      price &&
      dprice &&
      publisher &&
      imageUrl &&
      language &&
      isbn &&
      category &&
      uploadedImages.length > 0
    ) {
      try {
        let token = sessionStorage.getItem("token");

        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };

        const reqBody = new FormData();

        for (let key in bookDetails) {
          if (key !== "uploadedImages") {
            reqBody.append(key, bookDetails[key]);
          } else {
            bookDetails.uploadedImages.forEach((item) => {
              reqBody.append("uploadedImages", item);
            });
          }
        }

        console.log("FormData:");
        for (let pair of reqBody.entries()) {
          console.log(pair[0], pair[1]);
        }

        const response = await addBookApi(reqBody, reqHeader);

        if (response.status === 200) {
          alert(response.data.message);
        }

      } catch (error) {
        console.log(error);
        alert("Error while adding book");
      }

    } else {
      alert("please fill the form + upload image");
    }
  };

  // ✅ FIXED IMAGE UPLOAD
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (bookDetails.uploadedImages.length < 3) {

      setBookDetails({
        ...bookDetails,
        uploadedImages: [...bookDetails.uploadedImages, file],
      });

      const imgUrl = URL.createObjectURL(file);

      setPreview(imgUrl);
      setPreviewList([...previewList, imgUrl]);
    }
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    setUserDetails({
      ...userdetails,
      profile: file,
    });
  };

  return (
    <div className="w-[85%] mx-auto mt-6">

      <EditProfile
        userdetails={userdetails}
        setUserDetails={setUserDetails}
        open={open}
        setOpen={setOpen}
      />

      {/* PROFILE */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={
            userdetails.profile
              ? `${serverurl}/uploads/${userdetails.profile}`
              : "https://i.pravatar.cc/100"
          }
          className="w-20 h-20 rounded-full"
        />

        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-semibold">
              {userdetails.username} <span className="text-blue-500">✔</span>
            </h3>

            <button
              onClick={() => setOpen(true)}
              className="text-blue-600 border px-2 py-1 rounded"
            >
              ✏️ Edit
            </button>
          </div>

          <p>{userdetails.bio || "No bio added"}</p>
        </div>
      </div>

      {/* SELL BOOK */}
      {tab === "sell" && (
        <div>

          <input onChange={e => setBookDetails({...bookDetails,title:e.target.value})} placeholder="Title" />
          <input onChange={e => setBookDetails({...bookDetails,author:e.target.value})} placeholder="Author" />

          {/* ✅ FILE INPUT ADDED */}
          <input type="file" onChange={handleUpload} />

          <button onClick={handleAddBook}>
            Add Book
          </button>

        </div>
      )}

    </div>
  );
}