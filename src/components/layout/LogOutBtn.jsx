import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase";
import ModalApproveAction from "../modals/ModalApproveAction";
import styles from "./LogOutBtn.module.css";

export default function LogOutBtn() {
  const [showModal, setShowModal] = useState(false);
  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();
  
  const handleLogOut = async () => {
    try {
      // Firebase sign out
      await signOut(auth);
      // Local storage clear
      localStorage.removeItem("currentUser");
      // Context güncelle
      setCurrentUser(null);
      // Anasayfaya yönlendir
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      alert("An error occurred while logging out. Please try again.");
    }  
    setShowModal(false);
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)} 
        className={styles.logoutBtn}
      >
        Logout
      </button>
      
      {showModal && (
        <ModalApproveAction
          onConfirm={handleLogOut}
          onCancel={() => setShowModal(false)}
          title="Logout"
          message="Are you sure you want to logout?"
        />
      )}
    </>
  );
}