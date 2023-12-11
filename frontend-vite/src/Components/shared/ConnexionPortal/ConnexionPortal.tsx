import React, { useState } from 'react';
import './ConnexionPortal.css';

import waveAsset from "../../../Resources/Images/wave-asset.svg"


const ConnexionPortal = ({data} : any) => {

    console.log(data)

    return (
        <div className={"ConnexionModal"}>
            <div className={"ConnexionLabel"}>
                <h1>Connexion</h1>
            </div>
            <div className={"ConnexionWaveAsset"}>
                <img className={"wave-asset"} src={waveAsset}/>
            </div>
            <div>

            </div>
        </div>
    );
};

export default ConnexionPortal;
