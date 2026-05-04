import { NavLink } from "react-router-dom";
import styles from "./Nav.module.css";
export default function Nav({ onLinkClick }) {
    const navItems = [
        { path: "/news", label: "News" },
        { path: "/notices", label: "Notices" },
        { path: "/friends", label: "Friends" }, 
    ];
    return (
        <ul className={styles.nav}>
            {navItems.map((item) => (
                <li key={item.path}>
                    <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? styles.active : ""
                        }
                        onClick={onLinkClick}
                    >
                        {item.label}
                    </NavLink>
                </li>
            ))}
        </ul>
    );
}