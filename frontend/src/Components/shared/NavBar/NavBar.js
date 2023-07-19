import React, { Component, useState } from 'react';
import './NavBar.css';
import 'bootstrap';
import logo from '../../../Resources/Icons/surboard.svg';

const NavBar = () => {

    const [showLinks, setShowLinks] = useState(false)

    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }


    return(
        <nav className={`navbar ${showLinks ? "show-nav" : "hide-nav"}`}>
            <div className={'NavBarGauche'}>
                <img src={logo} width="70" height="70" className="LogoImage" alt={'MasterSurfBoard'}/>
                <h1 className={'NavBarTitle'}>MasterSurfBoard</h1>
            </div>
            <ul className={'navbar_links'}>
                <li className={'navbar_items slideInDown-1'}>
                    <a href='/' className={'navBarLink'}>
                        Accueil
                    </a>
                </li>
                <li className={'navbar_items slideInDown-2'}>
                    <a href='/' className={'navBarLink'}>
                        Energy Calc
                    </a>
                </li>
                <li className={'navbar_items slideInDown-3'}>
                    <a href='/' className={'navBarLink'}>
                        SurfBoard Chooser
                    </a>
                </li>
                <li className={'navbar_items slideInDown-4'}>
                    <a href='/' className={'navBarLink'}>
                        A Propos
                    </a>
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