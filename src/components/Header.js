import { LOGO_URL } from "../utils/constants";
import { Link, useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();

  const loginNav = () => {
    navigate("/loginpage");
  };

  return (
    <header className="header_con">
      <div className="header_insideCon">

        {/* Logo */}
        <div className="img_con">
          <Link to="/">
            <img src={LOGO_URL} alt="Vivahabhojanam" width={150} />
          </Link>
          {/* <p className="header_tagline">
            Delicious food, delivered fast 🍽️
          </p> */}
        </div>

        {/* Navigation */}
        <nav className="list_con">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li className="nav_highlight">
              <Link to="/offers">Offers</Link>
            </li>
          </ul>
        </nav>

        {/* Search + Auth */}
        <div className="header_actions">
          {/* <input
            type="text"
            className="header_search"
            placeholder="Search restaurants or dishes..."
          /> */}

          <button className="btn_signup">Sign Up</button>
          <button className="btn_login" onClick={loginNav}>
            Login
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
