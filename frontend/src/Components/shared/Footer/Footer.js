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
          <div className={'MediasIcons'}>
          </div>
      </div>
    )
}

export default Footer