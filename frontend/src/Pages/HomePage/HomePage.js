import React from 'react';
import './HomePage.css';
import sharpeye from '../../Resources/Images/sharpeye.png';
import longboard from '../../Resources/Images/longboard.png';
import wave from '../../Resources/Images/wave-asset.svg'
import {Link} from "react-router-dom";

const HomePage = (data) => {
    const { navBarOpened } = data
    document.title = "MasterSurfBoard"

    return (
      <div className={'HomePage'}>
          <div className={'InfosHomePage'}>
              <div className={`ImagesInfosHomePage ${navBarOpened ? "show-nav" : "hide-nav"}`}>
                  <img className={'Sharpeye'} src={sharpeye} alt={''} width={225} height={600} />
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
                      <button className={`ButtonBlue`}>
                          <Link to={'/surf-chooser'} className={'LinkColor'}>
                              <span>
                                  Help me choose
                              </span>
                          </Link>
                      </button>
                      <button className={'ButtonBlank'}>
                          <Link to={'/about'} className={'LinkColor'}>
                              About
                          </Link>
                      </button>
                  </div>
              </div>
          </div>
          <div className={'grades-bg'}>
              <img className={'BottomWave'} src={wave} alt={''}/>
          </div>
      </div>
    );

}

export default HomePage;
