import React, { useEffect, useState } from "react";
import { FaUser, FaTrashAlt } from "react-icons/fa";
import Serverurl from "@/api/Serverurl";
import { useAuth } from "@/context/useAuth";

const Users = () => {
  const [users, setUsers] = useState([]);
  const {setAlluser} = useAuth()

  // Fetch all users from backend
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await Serverurl.get("/api/ff/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data.users);
      setAlluser(res.data.users)
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const token = localStorage.getItem("token");
      await Serverurl.delete(`/api/ff/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(users.filter((user) => user._id !== id));
      setAlluser(users.filter((user) => user._id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="flex-1 bg-[#0F172A] min-h-screen p-4 md:8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="md:text-3xl font-bold text-white">Users Management</h1>
        <button
          onClick={fetchUsers}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Refresh
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-xl overflow-x-scroll md:overflow-hidden">
        <table className="min-w-full table-auto overflow-scroll">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="text-left px-6 py-3 text-gray-600 font-semibold">#</th>
              <th className="text-left px-6 py-3 text-gray-600 font-semibold">Name</th>
              <th className="text-left px-6 py-3 text-gray-600 font-semibold">Email</th>
              <th className="text-left px-6 py-3 text-gray-600 font-semibold">Role</th>
              <th className="text-center px-6 py-3 text-gray-600 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr
                  key={user._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-3">{index + 1}</td>
                  <td className="px-6 py-3 flex items-center gap-2">
                    <FaUser className="text-blue-500" /> {user.name}
                  </td>
                  <td className="px-6 py-3">{user.email}</td>
                  <td className="px-6 py-3">
                    {user.isAdmin ? (
                      <span className="text-green-600 font-semibold">Admin</span>
                    ) : (
                      <span className="text-gray-700">User</span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-center">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                    >
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No users found 😕
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
