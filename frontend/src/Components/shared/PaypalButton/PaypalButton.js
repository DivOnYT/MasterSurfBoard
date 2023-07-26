import React, {Component, useEffect, useState} from 'react';
import './PaypalButton.css';
import paypal from './paypal.svg'
import {Link} from "react-router-dom";

const PaypalButton = () => {

    return(
      <div>
        <Link to={''}>
          <button className={'PaypalButton'}>
            <img src={paypal} alt={'Paypal Link for donations'} height={20} width={20}/>
            <h1>aypal</h1>
          </button>
        </Link>
      </div>
    )
}

export default PaypalButton