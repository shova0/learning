import React from 'react'
import logo from "../assets/image.png"

function Header() {
    return(
        <header>
            <div className="container">
                <div className="row gy-4">
                    <div className="col-lg-2">
                        <a href="">
                            <img src={logo} alt=""/>
                            </a>
                    </div>
                    <div className="col-lg-4">
                        <marquee behavior="slide" direction="let">
                            agency oe tour and treaking
                        </marquee>
                    </div>
                    <div className="col-lg-3"></div>
                    <div className="col-lg-3"></div>
                </div>
            </div>
        </header>

    )
}
export default Header