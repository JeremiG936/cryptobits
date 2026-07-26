import React from "react";
import logo from "../assets/logo.png"

const NavBar = () => {
    return (
        <nav className="container-fluid p-0">
            <div className="d-flex h-100">
                <img src={logo} className="p-0 h-100" id="logo-nav"></img>
            </div>
        </nav>
    )
}

export default NavBar;