import React, { Component } from 'react';
import './About.css';
import celebi from '../../Resources/Icons/celebi.png'
import wave from "../../Resources/Images/wave-asset.svg";

class About extends Component{
    render() {
        return (
            <div className={'AboutPage'}>
                <div className={'AboutMe'}>
                  <div className={'rightDivAbout'}>
                  </div>
                  <div className={'leftDivAbout'}>
                    <img className={'ImgAboutMe'} src={celebi} alt={''} height={240} width={208.8} />
                    <h1 className={'TextAboutMe'}>Je m'appelle Côme d'Hérouville et je suis passionné de surf et de programmation.</h1>
                  </div>

                </div>
            </div>
        );
    }
}

export default About;
