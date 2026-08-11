import { NavLink } from "react-router-dom";
import {useCart } from "../context/CartContext.jsx";

function AppHeader(){
  const { totalItems } = useCart();
    return(
        <header className="site-header">
            <div className="site-header__inner">
                <NavLink className="site-logo" to="/">
                Product Showcase
                </NavLink>
                <nav aria-label="Main navigation">
          <ul className="site-nav">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive
                    ? "site-nav__link site-nav__link--active"
                    : "site-nav__link"
                }
              >
                Products
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  isActive
                    ? "site-nav__link site-nav__link--active"
                    : "site-nav__link"
                }
              >
                Favorites
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive
                    ? "site-nav__link site-nav__link--active"
                    : "site-nav__link"
                }
              >
                Cart ({totalItems})
              </NavLink>
            </li>
          </ul>
        </nav>
    </div>
</header>
    );
}

export default AppHeader;