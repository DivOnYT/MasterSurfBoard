// @ts-ignore
import React, {Component, useEffect, useState} from 'react';
import './NavBar.css';
import 'bootstrap';

import '../../../Resources/types'
import logo from '../../../Resources/Icons/surboard.svg'
import {Link} from "react-router-dom";

const NavBar = (data) => {
    const { isOpened, setOpened } = data

    const handleShowLinks = () => {
        setOpened(!isOpened)
    }

    return(
        <nav className={`navbar ${isOpened ? "show-nav" : "hide-nav"}`}>
            <div className={'NavBarGauche'}>
                <Link to={'/'}>
                    <img src={logo} width="70" height="70" className="LogoImage" alt={'MasterSurfBoard'}/>
                </Link>
                <h1 className={'NavBarTitle'}>MasterSurfBoard</h1>
            </div>
            <ul className={'navbar_links'}>
                <li className={'navbar_items slideInDown-1'}>
                    <h4>
                        <Link to='/' className={'navBarLink'}>
                            Home
                        </Link>
                    </h4>
                </li>
                <li className={'navbar_items slideInDown-2'}>
                    <h4>
                        <Link to='/e-calculator' className={'navBarLink'}>
                            Energy Calc
                        </Link>
                    </h4>
                </li>
                <li className={'navbar_items slideInDown-3'}>
                    <h4>
                        <Link to='/surf-chooser' className={'navBarLink'}>
                            SurfBoard Chooser
                        </Link>
                    </h4>
                </li>
                <li className={'navbar_items slideInDown-4'}>
                    <Link to='/about'>
                        <button className={'ButtonAbout'}>
                            <span>
                                About
                            </span>
                        </button>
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