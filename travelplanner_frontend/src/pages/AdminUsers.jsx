// src/pages/AdminUsers.jsx
import React, { useEffect, useState } from "react";
import adminService from "../services/adminService";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const load = () => {
    adminService.getUsers().then(setUsers);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container mx-auto px-6 py-6">
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>

      <div className="bg-white rounded shadow p-4">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Username</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              (u.username != 'admin') &&
              <tr key={u.userId} className="border-b">
                <td className="p-2">{u.username}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.active ? "Active" : "Inactive"}</td>
                <td className="p-2 flex gap-2">
                  <button
                    className="px-2 py-1 bg-green-100 rounded"
                    onClick={() =>
                      adminService.activateUser(u.userId).then(load)
                    }
                  >
                    Activate
                  </button>
                  <button
                    className="px-2 py-1 bg-yellow-100 rounded"
                    onClick={() =>
                      adminService.deactivateUser(u.userId).then(load)
                    }
                  >
                    Deactivate
                  </button>
                  <button
                    className="px-2 py-1 bg-red-100 rounded"
                    onClick={() =>
                      adminService.deleteUser(u.userId).then(load)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
