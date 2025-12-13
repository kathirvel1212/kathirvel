import React from "react";
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="Navbar">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/service">Service</Link></li>
                <li><Link to="/useState">UseState</Link></li>
                <li><Link to="/useeffect">useEffect</Link></li>
                <li><Link to="form">form</Link></li>
                </ul>
                
          </nav>
        );
    };
export default Navbar;
