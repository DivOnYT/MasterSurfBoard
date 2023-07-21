import React, { Component, useState } from 'react';
import './Footer.css';
import 'bootstrap';
import discord from '../../../Resources/Icons/discordIcon.svg'
import tiktok from '../../../Resources/Icons/tiktokIcon.svg'
import {Link} from "react-router-dom";

const Footer = () => {

  const [showLinks, setShowLinks] = useState(false)
  const IconsWidth = 60
  const IconsHeight = 60
    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }

    return(
      <div className={'Footer'}>
        <div>
          <div className={'SurfIconSite'}>

          </div>
          <div className={'MediasIcons'}>
            <h1 className={'ContactUs'}>Contact Us</h1>
            <Link to={''}>
              <img src={discord} alt={''} className={'Icons'} width={IconsWidth} height={IconsHeight} />
            </Link>
            <Link to={'https://www.tiktok.com/@surflife__'}>
              <img src={tiktok} alt={''} className={'Icons'} width={IconsWidth} height={IconsHeight} />
            </Link>
          </div>
          <div className={'LeftContent'}>
          </div>
        </div>

      </div>
    )
}

export default Footer