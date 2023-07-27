import React, {Component, useEffect, useState} from 'react';
import './CoffeeButton.css';
import coffee from '../../../Resources/Icons/BuyCoffeeTransparent.svg'
import {Link} from "react-router-dom";

const CoffeeButton = () => {

    return(
      <div>
        <Link to={'https://www.buymeacoffee.com/Comedhediv'}>
          <button className={'CoffeeButton'}>
            <img src={coffee} alt={''} height={40} width={40}/>
            <h1>Buy Me a Coffee</h1>
          </button>
        </Link>
      </div>
    )
}

export default CoffeeButton