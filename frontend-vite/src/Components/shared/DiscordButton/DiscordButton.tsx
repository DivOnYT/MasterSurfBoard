import React from 'react';
import './DiscordButton.css';

import discord from '../../../Resources/Icons/discordIcon.svg'

import {Link} from "react-router-dom";

const DiscordButton = () => {

    return(
      // <div>
      //   <Link to={'https://www.buymeacoffee.com/Comedhediv'}>
      //     <button className={'DiscordButton'} >
      //       <img src={discord} alt={'Discord Icon Button'} height={50} width={50}/>
      //       <h1>Buy Me a Coffee</h1>
      //     </button>
      //   </Link>
      // </div>
      <div className="cont">
        <button className="btn">
          <h1 className={'Discord'}>
            Discord
          </h1>
          <img className={'discordImg'} src={discord} height="40" width="40" alt={''}/>
          </button>
        </div>
    )
}

export default DiscordButton