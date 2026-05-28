import React, { useState } from "react";
import {
  Drawer,
  DrawerHeader,
  DrawerItems,
  Button,
  Label,
  TextInput,
} from "flowbite-react";
import { serverurl } from "../../services/serverUrl";
import { updateUserProfile } from "../../services/allApi";

function EditProfile({ userdetails, setUserDetails, open, setOpen }) {

  const [preview, setPreview] = useState("");

  // ✅ IMAGE UPLOAD
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    setUserDetails({
      ...userdetails,
      profile: file,
    });
  };

  // ✅ UPDATE PROFILE
  const handleUpdate = async () => {

    const { username, password, cpassword, bio, profile } = userdetails;

    // 🔥 FIX ID ISSUE
    const userId = userdetails.id || userdetails._id;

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
      const response = await updateUserProfile(userId, reqBody, reqHeader);

      alert(response.data.message);

      // ✅ UPDATE STATE
      setUserDetails(response.data.updateProfile);

      // ✅ UPDATE STORAGE
      sessionStorage.setItem(
        "existingUser",
        JSON.stringify(response.data.updateProfile)
      );

      setPreview(""); // optional reset
      setOpen(false);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Drawer open={open} onClose={() => setOpen(false)} className="bg-amber-100">

      <DrawerHeader title="Edit Profile" />

      <DrawerItems>

        {/* IMAGE */}
        <Label>
          <TextInput type="file" hidden onChange={handleUpload} />

          <img
            src={
              preview
                ? preview
                : typeof userdetails.profile === "string"
                ? `${serverurl}/uploads/${userdetails.profile}`
                : "https://i.pravatar.cc/150"
            }
            alt="profile"
            className="w-40 h-40 mx-auto pt-2 rounded-full object-cover cursor-pointer"
          />
        </Label>

        {/* USERNAME */}
        <div className="flex">
          <h1 className="mt-3 mx-auto text-2xl">
            {userdetails.username}
          </h1>
        </div>

        <TextInput
          value={userdetails.username}
          onChange={(e) =>
            setUserDetails({
              ...userdetails,
              username: e.target.value,
            })
          }
          placeholder="Username"
          className="my-2"
        />

        {/* PASSWORD */}
        <TextInput
          type="password"
          onChange={(e) =>
            setUserDetails({
              ...userdetails,
              password: e.target.value,
            })
          }
          placeholder="Password"
          className="my-2"
        />

        <TextInput
          type="password"
          onChange={(e) =>
            setUserDetails({
              ...userdetails,
              cpassword: e.target.value,
            })
          }
          placeholder="Confirm Password"
          className="my-2"
        />

        {/* BIO */}
        <TextInput
          value={userdetails.bio}
          onChange={(e) =>
            setUserDetails({
              ...userdetails,
              bio: e.target.value,
            })
          }
          placeholder="Bio"
          className="my-2"
        />

        {/* BUTTON */}
        <Button
          onClick={handleUpdate}
          className="bg-amber-900 !text-amber-50 mx-auto mt-5"
        >
          Update profile
        </Button>

      </DrawerItems>
    </Drawer>
  );
}

export default EditProfile;