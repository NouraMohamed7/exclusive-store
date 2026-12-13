import { FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Logout.css";
import Swal from "sweetalert2";
import { API_BASE_URL, DEMO_MODE } from "../../config";

const Logout = () => {
  const navigate = useNavigate();

  const confirmAndSignOut = () => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout!",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        Swal.fire({
          title: "Logged out!",
          icon: "success",
          timer: 1200,
          showConfirmButton: false,
        });
        setTimeout(() => navigate("/login"), 1200);
      }
    });
  };

  const handleLogout = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    if (DEMO_MODE) {
      confirmAndSignOut();
      return;
    }

    try {
      await fetch(`${API_BASE_URL}/users/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Error during logout:", error);
    }

    confirmAndSignOut();
  };

  return (
    <>
      <FaSignOutAlt
        size={20}
        onClick={handleLogout}
        className="logout-icon"
        style={{ cursor: "pointer" }}
        title="Logout"
      />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default Logout;
