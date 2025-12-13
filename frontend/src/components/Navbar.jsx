import React from "react";
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="Navbar">
            <u1>
                <li><Link to="/">Home</Home></Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/service">Service</Link></li>
                <li><Link to="/useState">UseState</Link</li>
                <li><Link to="/useeffect">useEffect</Link</li>
                </u1>
          </nav>
        );
    };
export default Navbar;
