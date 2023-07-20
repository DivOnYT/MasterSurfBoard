import React, {Component, useState, useEffect} from 'react';
import './HomePage.css';
import sharpeye from '../../Resources/Images/sharpeye.png';
import longboard from '../../Resources/Images/longboard.png';
import vague from '../../Resources/Images/vague.png'

const HomePage = (data) => {
    const { navBarOpened } = data

    console.log(navBarOpened)

    return (
      <div className={'HomePage'}>
        <div className={'InfosHomePage'}>
          <div className={`ImagesInfosHomePage ${navBarOpened ? "show-nav" : "hide-nav"}`}>
              <img className={'Vague'} src={vague} alt={''} />
              <img className={'Sharpeye'} src={sharpeye} alt={''} width={225} height={600} />
              <img className={'Longboard'} src={longboard} alt={''} width={200} height={800} />
          </div>

        </div>
      </div>
    );

}

export default HomePage;
