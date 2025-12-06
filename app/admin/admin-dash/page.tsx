"use client";

import React, { useEffect, useState, FormEvent, JSX } from "react";
import { useRouter } from "next/navigation";

// Type definitions
interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profilePicture?: string;
  identityDocument?: string;
}

interface Ad {
  id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  sellerEmail: string;
  status: "pending" | "approved" | "declined";
}

export default function AdminDashboard(): JSX.Element {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"users" | "ads">("users");

  // States for user data
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editingUserIndex, setEditingUserIndex] = useState<number | null>(null);
  const [userFilter, setUserFilter] = useState<string>("");

  // States for ad data
  const [ads, setAds] = useState<Ad[]>([]);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [editingAdIndex, setEditingAdIndex] = useState<number | null>(null);
  const [adFilter, setAdFilter] = useState<string>("");

  // States for modal image viewing
  const [selectedCNIC, setSelectedCNIC] = useState<string | null>(null);
  const [selectedAdImage, setSelectedAdImage] = useState<string | null>(null);

  // On mount: Check admin authentication and load stored users & ads
  useEffect(() => {
    const adminAuth = localStorage.getItem("adminAuth");
    if (!adminAuth) {
      router.push("/admin");
      return;
    }
    // Load users from localStorage
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      try {
        const parsedUsers: User[] = JSON.parse(storedUsers);
        setUsers(parsedUsers);
      } catch (error) {
        console.error("Failed to parse users:", error);
      }
    }
    // Load ads from localStorage
    const storedAds = localStorage.getItem("ads");
    if (storedAds) {
      try {
        const parsedAds: Ad[] = JSON.parse(storedAds);
        setAds(parsedAds);
      } catch (error) {
        console.error("Failed to parse ads:", error);
      }
    }
  }, [router]);

  // Update users in localStorage
  const updateUsersLocalStorage = (updatedUsers: User[]) => {
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  // Update ads in localStorage
  const updateAdsLocalStorage = (updatedAds: Ad[]) => {
    localStorage.setItem("ads", JSON.stringify(updatedAds));
  };

  // ------------- Filtering Computations -------------
  const filteredUsers = users.filter((user) => {
    const query = userFilter.toLowerCase();
    return (
      user.firstName.toLowerCase().includes(query) ||
      user.lastName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.phone.toLowerCase().includes(query)
    );
  });

  const filteredAds = ads.filter((ad) => {
    const query = adFilter.toLowerCase();
    return (
      ad.title.toLowerCase().includes(query) ||
      ad.sellerEmail.toLowerCase().includes(query) ||
      ad.status.toLowerCase().includes(query)
    );
  });

  // ----------------- User Operations -----------------
  const handleDeleteUser = (index: number) => {
    if (window.confirm("Are you sure you want to delete this user account?")) {
      const updatedUsers = [...users];
      updatedUsers.splice(index, 1);
      setUsers(updatedUsers);
      updateUsersLocalStorage(updatedUsers);
    }
  };

  const handleEditUser = (user: User, index: number) => {
    setEditingUser({ ...user });
    setEditingUserIndex(index);
  };

  const handleEditUserSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingUser !== null && editingUserIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editingUserIndex] = editingUser;
      setUsers(updatedUsers);
      updateUsersLocalStorage(updatedUsers);
      setEditingUser(null);
      setEditingUserIndex(null);
    }
  };

  // ----------------- Ad Operations -----------------
  const handleDeleteAd = (index: number) => {
    if (window.confirm("Are you sure you want to delete this ad?")) {
      const updatedAds = [...ads];
      updatedAds.splice(index, 1);
      setAds(updatedAds);
      updateAdsLocalStorage(updatedAds);
    }
  };

  const handleEditAd = (ad: Ad, index: number) => {
    setEditingAd({ ...ad });
    setEditingAdIndex(index);
  };

  const handleEditAdSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingAd !== null && editingAdIndex !== null) {
      const updatedAds = [...ads];
      updatedAds[editingAdIndex] = editingAd;
      setAds(updatedAds);
      updateAdsLocalStorage(updatedAds);
      setEditingAd(null);
      setEditingAdIndex(null);
    }
  };

  const handleAdApprove = (index: number) => {
    const updatedAds = [...ads];
    updatedAds[index].status = "approved";
    setAds(updatedAds);
    updateAdsLocalStorage(updatedAds);
  };

  const handleAdDecline = (index: number) => {
    const updatedAds = [...ads];
    updatedAds[index].status = "declined";
    setAds(updatedAds);
    updateAdsLocalStorage(updatedAds);
  };

  // ----------------- Logout -----------------
  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    router.push("/admin");
  };

  // ----------------- Modals -----------------

  // Modal for editing a user
  const renderEditUserModal = () => {
    if (!editingUser) return null;
    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
        onClick={() => {
          setEditingUser(null);
          setEditingUserIndex(null);
        }}
      >
        <div
          className="bg-white rounded-lg shadow-xl p-6 w-96"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-2xl font-bold mb-4">Edit User</h2>
          <form onSubmit={handleEditUserSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="First Name"
              value={editingUser.firstName}
              onChange={(e) =>
                setEditingUser({ ...editingUser, firstName: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={editingUser.lastName}
              onChange={(e) =>
                setEditingUser({ ...editingUser, lastName: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              value={editingUser.phone}
              onChange={(e) =>
                setEditingUser({ ...editingUser, phone: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Profile Picture URL"
              value={editingUser.profilePicture ?? ""}
              onChange={(e) =>
                setEditingUser({
                  ...editingUser,
                  profilePicture: e.target.value,
                })
              }
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="CNIC / Identity Document URL"
              value={editingUser.identityDocument ?? ""}
              onChange={(e) =>
                setEditingUser({
                  ...editingUser,
                  identityDocument: e.target.value,
                })
              }
              className="w-full px-4 py-2 border rounded"
            />
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => {
                  setEditingUser(null);
                  setEditingUserIndex(null);
                }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Modal for editing an ad
  const renderEditAdModal = () => {
    if (!editingAd) return null;
    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
        onClick={() => {
          setEditingAd(null);
          setEditingAdIndex(null);
        }}
      >
        <div
          className="bg-white rounded-lg shadow-xl p-6 w-96"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-2xl font-bold mb-4">Edit Ad</h2>
          <form onSubmit={handleEditAdSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Title"
              value={editingAd.title}
              onChange={(e) =>
                setEditingAd({ ...editingAd, title: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <textarea
              placeholder="Description"
              value={editingAd.description}
              onChange={(e) =>
                setEditingAd({ ...editingAd, description: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={editingAd.price}
              onChange={(e) =>
                setEditingAd({
                  ...editingAd,
                  price: parseFloat(e.target.value),
                })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              value={editingAd.image ?? ""}
              onChange={(e) =>
                setEditingAd({ ...editingAd, image: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="email"
              placeholder="Seller Email"
              value={editingAd.sellerEmail}
              disabled
              className="w-full px-4 py-2 border rounded bg-gray-100"
            />
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => {
                  setEditingAd(null);
                  setEditingAdIndex(null);
                }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Modal to display a larger CNIC image
  const renderCNICModal = () => {
    if (!selectedCNIC) return null;
    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 cursor-pointer"
        onClick={() => setSelectedCNIC(null)}
      >
        <div
          className="relative bg-white p-4 rounded shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={selectedCNIC}
            alt="CNIC Details"
            className="max-w-full max-h-[90vh] object-contain"
          />
          <button
            onClick={() => setSelectedCNIC(null)}
            className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full p-2"
          >
            X
          </button>
        </div>
      </div>
    );
  };

  // Modal to display a larger product ad image
  const renderAdImageModal = () => {
    if (!selectedAdImage) return null;
    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 cursor-pointer"
        onClick={() => setSelectedAdImage(null)}
      >
        <div
          className="relative bg-white p-4 rounded shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={selectedAdImage}
            alt="Ad Image"
            className="max-w-full max-h-[90vh] object-contain"
          />
          <button
            onClick={() => setSelectedAdImage(null)}
            className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full p-2"
          >
            X
          </button>
        </div>
      </div>
    );
  };

  // ----------------- Render Dashboard -----------------
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition duration-200 shadow-md"
          >
            Logout
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 rounded ${
              activeTab === "users"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Users
          </button>
          <button
            onClick={() => setActiveTab("ads")}
            className={`px-4 py-2 rounded ${
              activeTab === "ads"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Product Ads
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="bg-white shadow-lg rounded-lg overflow-x-auto">
            <div className="p-4">
              <input
                type="text"
                placeholder="Search users by name, email, or phone..."
                value={userFilter}
                onChange={(e) => setUserFilter(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            {filteredUsers.length === 0 ? (
              <div className="p-6">
                <p className="text-lg text-gray-700">No users found.</p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Profile</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">First Name</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Last Name</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Email</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Phone</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">CNIC</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredUsers.map((user, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-4 py-2">
                        {user.profilePicture ? (
                          <img
                            src={user.profilePicture}
                            alt="Profile"
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-700">
                            N/A
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-2 text-gray-700">{user.firstName}</td>
                      <td className="px-4 py-2 text-gray-700">{user.lastName}</td>
                      <td className="px-4 py-2 text-gray-700">{user.email}</td>
                      <td className="px-4 py-2 text-gray-700">{user.phone}</td>
                      <td className="px-4 py-2 text-gray-700">
                        {user.identityDocument ? (
                          <button onClick={() => setSelectedCNIC(user.identityDocument!)}>
                            <img
                              src={user.identityDocument}
                              alt="CNIC"
                              className="w-10 h-10 rounded object-cover"
                            />
                          </button>
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditUser(user, index)}
                            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteUser(index)}
                            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Product Ads Tab */}
        {activeTab === "ads" && (
          <div className="bg-white shadow-lg rounded-lg overflow-x-auto">
            <div className="p-4">
              <input
                type="text"
                placeholder="Search ads by title, seller email, or status..."
                value={adFilter}
                onChange={(e) => setAdFilter(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            {filteredAds.length === 0 ? (
              <div className="p-6">
                <p className="text-lg text-gray-700">No product ads found.</p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Title</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Seller Email</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Price</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Status</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Image</th>
                    <th className="px-4 py-2 text-left text-sm font-bold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAds.map((ad, index) => (
                    <tr
                      key={ad.id}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-4 py-2 text-gray-700">{ad.title}</td>
                      <td className="px-4 py-2 text-gray-700">{ad.sellerEmail}</td>
                      <td className="px-4 py-2 text-gray-700">${ad.price.toFixed(2)}</td>
                      <td className="px-4 py-2 text-gray-700 capitalize">{ad.status}</td>
                      <td className="px-4 py-2">
                        {ad.image ? (
                          <button onClick={() => setSelectedAdImage(ad.image!)}>
                            <img
                              src={ad.image}
                              alt="Ad"
                              className="w-10 h-10 rounded object-cover"
                            />
                          </button>
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex flex-col space-y-1">
                          {ad.status === "pending" && (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleAdApprove(index)}
                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleAdDecline(index)}
                                className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors"
                              >
                                Decline
                              </button>
                            </div>
                          )}
                          <button
                            onClick={() => handleEditAd(ad, index)}
                            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteAd(index)}
                            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
      {renderEditUserModal()}
      {renderEditAdModal()}
      {renderCNICModal()}
      {renderAdImageModal()}
    </div>
  );
}
