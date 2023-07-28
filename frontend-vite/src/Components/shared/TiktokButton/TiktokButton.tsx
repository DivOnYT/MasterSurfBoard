// @ts-ignore
import React from 'react';
import './TiktokButton.css';

import '../../../Resources/types'
import tiktok from '../../../Resources/Icons/LogoTiktok.svg'

import {Link} from "react-router-dom";

const TiktokButton = () => {

    return(
      <div className="TiktokCont">
          <Link to={'/'}>
              <button className="TiktokBtn">
                  <h1 className={'Tiktok'}>
                      Tiktok
                  </h1>
                  <img className={'TiktokImg'} src={tiktok} height="40" width="40" alt={''}/>
              </button>
          </Link>
        </div>
    )
}

export default TiktokButton