import React, { Component, useState } from 'react';
import './Footer.css';
import 'bootstrap';

const Footer = () => {

    const [showLinks, setShowLinks] = useState(false)
    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }

    return(
      <div className={'Footer'}>
        <div>
          <div className={'MediasIcons'}>
          </div>
        </div>

      </div>
    )
}

export default Footer