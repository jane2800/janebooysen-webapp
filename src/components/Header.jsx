import styles from "./Header.module.css";
import logo from "../img/logo-badge.png";
import Nav from "./Nav";

function Header() {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <a href="#top" className={styles.brand} aria-label="Jané Booysen, back to top">
                    <img src={logo} alt="" width="44" height="44" className={styles.logo} />
                </a>
                <div className={styles.right}>
                    <Nav />
                </div>
            </div>
        </header>
    );
}

export default Header;
