import { useState } from "react";   
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import Nav from "./Nav";
import AutNav from "./AutNav";
import UserNav from "./UserNav";
import styles from "./Header.module.css";

export default function Header() {
    const { currentUser } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    // menü kapat
    const closeMenu = () => setIsMenuOpen(false);
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    <img src="/logo.svg" alt="Petlove" />
                    <span>Petlove</span>    
                </Link>
                {/* Buger menü */}
                <button 
                   className={styles.burger}
                   onClick={() => setIsMenuOpen(!isMenuOpen)}
                   img="/burger.svg">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                {/* Navigation- mobil menü */}
                <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}>
                    <Nav onLinkClick={closeMenu} />
                     {/* Yetki durumuna göre farklı navigasyon */}
                    {currentUser ? (
                        <UserNav onLinkClick={closeMenu} />
                    ) : (
                        <AutNav onLinkClick={closeMenu} />
                    )}
                </nav>
                {/* Overlay */}
                {isMenuOpen && 
                  (<div className={styles.overlay} onClick={closeMenu}></div>

                  )}   
            </div>
        </header>
    );
}