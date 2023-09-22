// @ts-ignore
import React, { Component, useState } from 'react';
import './Footer.css';
import 'bootstrap';
import {Link} from "react-router-dom"

import '../../../Resources/types'

import logo from "../../../Resources/Icons/surboard.svg"
import discord from '../../../Resources/Icons/discord-icon.png'
import insta from '../../../Resources/Icons/myinsta.png'
import tiktok from '../../../Resources/Icons/mytiktok.png'
import surf from '../../../Resources/Icons/1Surf.svg'

const Footer = () => {

  const [showLinks, setShowLinks] = useState(false)
  const IconsWidth = 60
  const IconsHeight = 60
    const handleShowLinks = () => {
        setShowLinks(!showLinks)
    }

    return (
        <div className="footer">
            <img className="surfboard" src={logo} alt={'Surfboard Logo'}/>
            <p className="surfmaster-tous">SurfMaster ©<br/>2023 Tous Droits Réservés</p>


            <div className="overlap-group">
                <div className="div"></div>
                <div className="text-wrapper">Videos</div>
                <div className="text-wrapper-2">Plans</div>
                <div className="text-wrapper-4">Beginner</div>
                <img className="element" src={surf} alt={'Surf Icon'}/>
                <div className="text-wrapper-5">About</div>
                <div className="text-wrapper-6">Home</div>
                <div className="text-wrapper-3">Sponsors</div>
                <div className="space-between"></div>
            </div>

            <p className="p">SurfMaster is a free to use website to upgrade your level.</p>


            <img className="mytiktok" src={tiktok} alt={'Tiktok Icon'}/>
            <img className="myinsta" src={insta} alt={'Insta Icon'}/>
            <img className="discord-icon" src={discord} alt={'Discord Icon'}/>
        </div>
    );
}

export default Footer