import Serverurl from "@/api/Serverurl";
import { useAuth } from "@/context/useAuth";
import React, { useState } from "react";
import { toast } from "sonner";

const CreateRoom = () => {
  const [formData, setFormData] = useState({
    roomname: "",
    playersize: "",
    slots: "",
    bannerPhoto: "",
    matchtime: "",
    winprice: "",
  });

  const { allroomDetails, setRoomDetails, fetchRoomDetails } = useAuth()
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  // Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "bannerPhoto") {
      // file input ke liye
      setFormData({ ...formData, bannerPhoto: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Create room
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const form = new FormData();
      Object.keys(formData).forEach((key) => {
        form.append(key, formData[key]);
      });

      await Serverurl.post("/api/ff/admin/createroom", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Room created successfully!");

      setFormData({
        roomname: "",
        playersize: "",
        slots: "",
        bannerPhoto: "",
        matchtime: "",
        winprice: "",
      });
      fetchRoomDetails()

    } catch (error) {
      console.error("Error creating room", error);
      toast.error("Failed to create room");
    } finally {
      setLoading(false);
    }
  };

  //  Delete room
  const handleDelete = async (id) => {
    try {
      await Serverurl.delete(`/api/ff/admin/deleteroom/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoomDetails((prev) => prev.filter((room) => room._id !== id));
      toast.success("Room deleted successfully!");
    } catch (error) {
      console.error("Error deleting room", error);
      toast.error("Failed to delete room");
    }
  };


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="md:text-3xl font-bold mb-6 text-gray-800">Room Management</h1>

      {/* Create Room Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
        encType="multipart/form-data"
      >
        {Object.keys(formData).map((key) => (
          <input
            key={key}
            type={
              key === "matchtime"
                ? "datetime-local"
                : key === "bannerPhoto"
                  ? "file"
                  : "text"
            }
            name={key}
            placeholder={key.toUpperCase()}
            value={
              key === "bannerPhoto"
                ? undefined
                : formData[key]
            }
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500"
          />
        ))}

        <button
          type="submit"
          disabled={loading}
          className="col-span-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          {loading ? "Creating Room..." : "Create Room"}
        </button>
      </form>

      {/* Room List */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          All Rooms ({allroomDetails.length})
        </h2>

        {allroomDetails.length === 0 ? (
          <p className="text-gray-500">No rooms found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border">
              <thead>
                <tr className="bg-gray-200 text-gray-700">
                  <th className="p-2 border">Banner</th>
                  <th className="p-2 border">Room Name</th>
                  <th className="p-2 border">Player Size</th>
                  <th className="p-2 border">Slots</th>
                  <th className="p-2 border">Match Time</th>
                  <th className="p-2 border">Win Price</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {allroomDetails.map((room) => (
                  <tr key={room._id} className="text-center">
                    <td className="p-2 border">
                      {room.bannerURL ? (
                        <img
                          src={room.bannerURL}
                          alt="Banner"
                          className="w-20 h-12 object-cover rounded-md mx-auto"
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="p-2 border whitespace-nowrap">{room.roomname}</td>
                    <td className="p-2 border">{room.playersize}</td>
                    <td className="p-2 border">{room.slots}</td>
                    <td className="p-2 border whitespace-nowrap">{room.matchtime}</td>
                    <td className="p-2 border">{room.winprice}</td>
                    <td className="p-2 border">
                      <button
                        onClick={() => handleDelete(room._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateRoom;
