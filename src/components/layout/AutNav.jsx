import { NavLink } from "react-router-dom";
import styles from "./AutNav.module.css";

export default function AutNav({onLinkClick}) {
    return (
        <div className={styles.authnav}>
            <NavLink to="/login" onClick={onLinkClick}>Login</NavLink>
            <NavLink to="/register" onClick={onLinkClick}>Register</NavLink>
        </div>
    );
}