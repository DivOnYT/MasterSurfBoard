import React, {Component, useEffect, useState} from 'react';
import './PaypalButton.css';
import 'bootstrap';
import paypal from './paypal.svg'

const PaypalButton = () => {

    return(
      <div>
        <button className={'PaypalButton'}>
          <img src={paypal} alt={'Paypal Link for donations'} height={20} width={20}/>
          <h1>aypal</h1>
        </button>
      </div>
    )
}

export default PaypalButton