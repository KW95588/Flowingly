import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import styles from "./PageNav.module.css";

function PageNav() {
  return (
    <nav className={styles.nav}>
      <Logo />

      <ul>
        <li>
          <NavLink to="/solutions">Solutions</NavLink>
        </li>
        <li>
          <NavLink to="/pricing">Pricing</NavLink>
        </li>
        <li>
          <NavLink to="/uploaddata" className={styles.ctaLink}>
            Upload Data
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default PageNav;
