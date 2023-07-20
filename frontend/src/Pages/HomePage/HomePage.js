import React, {Component, useState, useEffect} from 'react';
import './HomePage.css';
import sharpeye from '../../Resources/Images/sharpeye.png';
import longboard from '../../Resources/Images/longboard.png';
import vague from '../../Resources/Images/surf-back.jpg'

const HomePage = (data) => {
    const { navBarOpened } = data

    return (
      <div className={'HomePage'}>
        <div className={'InfosHomePage'}>
          <div className={`ImagesInfosHomePage ${navBarOpened ? "show-nav" : "hide-nav"}`}>
              <img className={'Sharpeye'} src={sharpeye} alt={''} width={225} height={600} />
              <img className={'Longboard'} src={longboard} alt={''} width={200} height={800} />

          </div>
            {/*<img className={'Vague'} src={vague} alt={''}/>*/}
        </div>
      </div>
    );

}

export default HomePage;
