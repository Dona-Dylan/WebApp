import authService from "../services/authService";

export default function Dashboard() {
  const handleLogout = () => {
    authService.logout();
    window.location.href = "/login";
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <button
        onClick={handleLogout}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
