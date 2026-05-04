import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import LogOutBtn from "./LogOutBtn";
import styles from "./UserNav.module.css";

export default function UserNav({ onLinkClick }) {
    const { currentUser } = useAuth(); 

    // Varsayılan avatar
    const defaultAvatar = "/default-avatar.png";
    const userAvatar = currentUser?.photoURL || defaultAvatar;
    const userName = currentUser?.displayName || currentUser?.email?.split("@")[0] || "User";

    return (
        <div className={styles.usernav}>
            <Link to="/profile" className={styles.profileLink} onClick={onLinkClick}>
                <img src={userAvatar} alt="User Avatar" className={styles.avatar} />
                <span className={styles.username}>{userName}</span>
            </Link>
            <LogOutBtn />
        </div>
    );
}