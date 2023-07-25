import React, { Component } from 'react';
import './About.css';
import celebi from '../../Resources/Icons/celebi.png'

class About extends Component{
    render() {
        return (
            <div className={'AboutPage'}>
                <div className={'AboutMe'}>
                  <img className={'ImgAboutMe'} src={celebi} alt={''} height={240} width={208.8} />
                  <h1 className={'TextAboutMe'}>Coucou ls reufs</h1>
                </div>
            </div>
        );
    }
}

export default About;
