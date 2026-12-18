
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

function DashboardPage() {
  const { user, logout, isLoading } = useContext(AuthContext);

  const navigate = useNavigate();

  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">

      <div className="max-w-3xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        <div className="bg-gray-800 rounded-xl p-8 shadow-lg">

          <div className="flex flex-col items-center text-center">

            {user?.avatar ? (
              <img
                src={user.avatar}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover mb-4"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold mb-4">
                {user?.fullName?.charAt(0)}
              </div>
            )}

            <h2 className="text-2xl font-bold text-white">
              {user?.fullName}
            </h2>

            <p className="text-gray-400 mt-1">
              @{user?.username}
            </p>

          </div>

          <div className="border-t border-gray-700 mt-8 pt-6 space-y-4">

            <div>
              <p className="text-gray-400 text-sm">
                Full Name
              </p>

              <p className="text-white">
                {user?.fullName}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Username
              </p>

              <p className="text-white">
                {user?.username}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Email
              </p>

              <p className="text-white">
                {user?.email}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Account Created
              </p>

              <p className="text-white">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "Not available"}
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;
