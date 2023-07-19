import React, { Component, useState } from 'react';
import './Footer.css';
import 'bootstrap';
import logo from '../../../Resources/Icons/surboard.svg';
import {Link} from "react-router-dom";

const Footer = () => {

    const [showLinks, setShowLinks] = useState(false)

    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }


    return(
      <div className={'Footer'}>
          <p> Salu fefe t</p>
      </div>
    )
}

export default Footer