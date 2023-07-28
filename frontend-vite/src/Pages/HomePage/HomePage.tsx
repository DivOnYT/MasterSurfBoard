// @ts-ignore
import React from 'react';
import './HomePage.css';

import '../../Resources/types'

import sharpeye from '../../Resources/Images/sharpeye.webp'
import longboard from '../../Resources/Images/longboard.webp'
import wave from '../../Resources/Images/wave-asset.svg'
import {Link} from "react-router-dom";

const HomePage = (data) => {
    const { navBarOpened } = data
    document.title = "MasterSurfBoard"

    return (
      <div className={'HomePage'}>
          <div className={'InfosHomePage'}>
              <div className={`ImagesInfosHomePage ${navBarOpened ? "show-nav" : "hide-nav"}`}>
                  <img className={'Sharpeye'} src={sharpeye} alt={''}  height={600} />
                  <img className={'Longboard'} src={longboard} alt={''} width={200} height={800} />
              </div>
              <div className={'hero-side-content-right'}>
                  <h1 className={'text-header'}>
                      Choose Board Has
                      <span className={'blue'}> Never </span>
                      Been This Easy
                  </h1>
                  <div className={'description-hero-header'}>
                      MasterSurfBoard is a free weight calculator for helping you choosing your surfboard. It takes your possible energy and calculate your potential on each board.
                  </div>
                  <div className={'align-row'}>
                      <Link to={'/surf-chooser'} className={'LinkColor'}>
                          <button className={`ButtonBlue`}>
                              <span>
                                  Help me choose
                              </span>
                          </button>
                      </Link>
                      <Link to={'/about'} className={'LinkColor'}>
                          <button className={'ButtonBlank'}>
                              About
                          </button>
                      </Link>
                  </div>
              </div>
          </div>
          <div className={'grades-bg'}>
              <img className={'BottomWave'} src={wave} alt={''}/>
          </div>
          <div className={'HomeListInfos'}>
              <h2>
                  When We Say it’s
                  <br/>
                  Easy,
                  <span className={'blue'}> We Mean it</span>
              </h2>
          </div>
      </div>
    );

}

export default HomePage;
