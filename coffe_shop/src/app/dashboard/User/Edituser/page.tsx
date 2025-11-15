"use client";
import React, { useState, useEffect } from 'react';
import { User, Camera } from 'lucide-react';
import { useSearchParams, useRouter } from "next/navigation";

export default function EditUserAccount() {

  const searchParams = useSearchParams();
  const router = useRouter();
  const userId = searchParams.get("id");

  const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050";

  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    dateOfBirth: '',
    phoneNumber: '',
    address: '',
    email: '',
    username: '',
    password: ''
  });

  // ==============================
  // 1) โหลดข้อมูล user จาก backend
  // ==============================
  useEffect(() => {
    if (userId) loadUser();
  }, [userId]);

  async function loadUser() {
    try {
      const res = await fetch(`${API}/api/users/search?userID=${userId}`);
      const data = await res.json();

      if (data.length === 0) {
        alert("User not found");
        return;
      }

      const u = data[0];

      setFormData({
        firstname: u.First_Name || "",
        lastname: u.Last_Name || "",
        dateOfBirth: u.Date_of_Birth || "",
        phoneNumber: u.Phone_Number || "",
        address: u.Address || "",
        email: u.Email || "",
        username: u.Username || "",
        password: "" // password ไม่ preload
      });

    } catch (err) {
      console.error("ERROR loading user:", err);
    }
  }

  // ==============================
  // 2) UPDATE / PUT
  // ==============================
  async function handleSave() {
    if (!userId) return alert("Missing user ID");

    const bodyData = {
      First_Name: formData.firstname,
      Last_Name: formData.lastname,
      Date_of_Birth: formData.dateOfBirth,
      Phone_Number: formData.phoneNumber,
      Address: formData.address,
      Email: formData.email,
      Username: formData.username,
      Password: formData.password, // optional
    };

    try {
      const res = await fetch(`${API}/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData)
      });

      const data = await res.json();
      console.log("UPDATE RESULT:", data);

      if (!data.success) {
        alert("Update failed: " + data.message);
        return;
      }

      alert("User updated successfully!");
      router.push("/dashboard/User");

    } catch (err) {
      console.error("UPDATE ERROR:", err);
      alert("Cannot connect to backend");
    }
  }

  // ==============================
  // 3) CANCEL → reset แล้วกลับหน้า
  // ==============================
  const handleCancel = () => {
    router.push("/dashboard/User");
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-700">
      <div className="w-80"></div>

      <div className="flex-1 p-8 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-white text-3xl">Edit User Account</h1>
          <h2 className="text-white text-3xl">User Account Management</h2>
        </div>
        <hr className="mb-6 border-white"/>

        <div className="bg-white rounded-3xl p-8">
          <div className="bg-gray-300 rounded-2xl p-8">
            <div className="flex items-center gap-3">
              <div className="bg-black p-3 rounded-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-xl">User Information</span>
            </div>

            <div className="flex justify-center mb-3">
              <div className="relative">
                <div className="w-60 h-60 rounded-full bg-indigo-400 flex items-center justify-center overflow-hidden">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-20 h-20 text-white" />
                    </div>
                  )}
                </div>

                <label className="absolute bottom-0 right-0 bg-gray-600 p-2 rounded-full cursor-pointer hover:bg-gray-700 transition">
                  <Camera className="w-6 h-6 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <hr className="mb-6 border-gray-400" />

            <div className="grid grid-cols-2 gap-6">

              <div className="space-y-6">
                <div>
                  <label className="block font-semibold mb-2 text-lg">Firstname</label>
                  <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleInputChange}
                    placeholder="ENTER FIRSTNAME"
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-lg">Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-lg">Phone number</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-lg">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-lg">Username</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block font-semibold mb-2 text-lg">Lastname</label>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-lg">Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0 h-64 resize-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-lg">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-white border-0"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white px-12 py-3 rounded-lg font-semibold transition"
              >
                UPDATE
              </button>

              <button
                onClick={handleCancel}
                className="bg-red-500 hover:bg-red-600 text-white px-12 py-3 rounded-lg font-semibold transition"
              >
                CANCEL
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
