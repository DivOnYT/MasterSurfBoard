import React, {Component, useEffect, useState} from 'react';
import './CoffeeButton.css';
import coffee from '../../../Resources/Icons/BuyCoffeeTransparent.svg'

const CoffeeButton = () => {

    return(
      <div>
        <button className={'CoffeeButton'}>
          <img src={coffee} alt={''} height={40} width={40}/>
          <h1>Buy Me a Coffee</h1>
        </button>
      </div>
    )
}

export default CoffeeButton