import React, { Component, useState } from 'react';
import './NavBar.css';
import 'bootstrap';
import logo from '../../../Resources/Icons/surboard.svg';
import {Link} from "react-router-dom";

const NavBar = () => {

    const [showLinks, setShowLinks] = useState(false)

    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }


    return(
        <nav className={`navbar ${showLinks ? "show-nav" : "hide-nav"}`}>
            <div className={'NavBarGauche'}>
                <Link to={'/'}>
                    <img src={logo} width="70" height="70" className="LogoImage" alt={'MasterSurfBoard'}/>
                </Link>
                <h1 className={'NavBarTitle'}>MasterSurfBoard</h1>
            </div>
            <ul className={'navbar_links'}>
                <li className={'navbar_items slideInDown-1'}>
                    <Link to='/' className={'navBarLink'}>
                        Accueil
                    </Link>
                </li>
                <li className={'navbar_items slideInDown-2'}>
                    <Link to='/e-calculator' className={'navBarLink'}>
                        Energy Calc
                    </Link>
                </li>
                <li className={'navbar_items slideInDown-3'}>
                    <Link to='/surf-chooser' className={'navBarLink'}>
                        SurfBoard Chooser
                    </Link>
                </li>
                <li className={'navbar_items slideInDown-4'}>
                    <Link to='/about' className={'navBarLink'}>
                        A Propos
                    </Link>
                </li>

            </ul>
            <button className={'navbar_burger'} onClick={handleShowLinks}>
                <span className={'burger-bar'}></span>
            </button>

        </nav>
        // <div className="NavBar">
        //     <div className={'NavBarGauche'}>
        //         <img src={logo} width="70" height="70" className="LogoImage" alt={'MasterSurfBoard'}/>
        //         <h1 className={'NavBarTitle'}>MasterSurfBoard</h1>
        //     </div>
        // </div>
    )
}

export default NavBar