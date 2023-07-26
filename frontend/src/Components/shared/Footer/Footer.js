import React, { Component, useState } from 'react';
import './Footer.css';
import 'bootstrap';
import discord from '../../../Resources/Icons/discordIcon.svg'
import tiktok from '../../../Resources/Icons/tiktokIcon.svg'
import {Link} from "react-router-dom"
import logo from "../../../Resources/Icons/surboard.svg"
import paypal from '../../../Resources/Icons/Paypal.png'
import Coffee from '../../../Resources/Icons/BuyCoffee.svg'
import board from '../../../Resources/Icons/1Surf.svg'
import wave from '../../../Resources/Icons/wave.svg'

const Footer = () => {

  const [showLinks, setShowLinks] = useState(false)
  const IconsWidth = 60
  const IconsHeight = 60
    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }

    return(
      <div className={'Footer'}>

        <div className={'FootBarGauche'}>
          <Link to={'/'}>
            <img src={logo} width="80" height="80" className="FooterLogoImage" alt={'MasterSurfBoard'}/>
          </Link>

        </div>

        <div className={'MediasIcons'} id={'SocialMedias'}>
          <h1 className={'ContactUs'}>Contact Us</h1>
          <Link to={''}>
            <img src={discord} alt={''} className={'Icons'} width={IconsWidth} height={IconsHeight} />
          </Link>
          <Link to={'https://www.tiktok.com/@surflife__'}>
            <img src={tiktok} alt={''} className={'Icons'} width={IconsWidth} height={IconsHeight} />
          </Link>
        </div>

        <div className={'IconBoard'} height={120} width={120}>
          <img src={board} alt={''} height={120} width={120} />
        </div>

        <div className={'Supporting'} id={'SupportUs'}>
          <h1 className={'FadeText'}>Support Us</h1>
          <Link to={''}>
            <img src={paypal} alt={''} className={'Icons'} width={IconsWidth} height={IconsHeight} />
          </Link>
          <Link to={'https://www.buymeacoffee.com/Comedhediv'}>
            <img src={Coffee} alt={'Buy me a coffee. Its a platform to donate to creators'} className={'Icons'} width={IconsWidth} height={IconsHeight} />
          </Link>
        </div>

        <div className={'FootBarDroite'}>
          <img className={'WaveLogo'} src={wave} alt={''} height={IconsHeight} width={IconsWidth} />
          <h1 className={'FootBarText'}>Copyrigths MasterSurfBoard 2023-2024</h1>
        </div>

      </div>
    )
}

export default Footer