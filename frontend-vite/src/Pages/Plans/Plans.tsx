import React, { Component } from 'react';
import './Plans.css';

import polygon from '../../Resources/Images/polygon.png'
import sourceLogo from '../../Resources/Images/sourceLogo.png'
import sourceLogo2 from '../../Resources/Images/sourceLogo2.png'
import {Link} from "react-router-dom";


class PlansPage extends Component{
  render() {
    document.title = "SurfMaster - Plans"
      return (
          <div className="plans-page">
              <div className="plans-page-n">
                  <div className="overlap-group">
                      <div className="ellipse"></div>
                      <div className="rectangle"></div>
                      <div className="div"></div>
                      <img className="polygon" src={polygon} alt={""}/>
                      <div className="ellipse-2"></div>
                      <div className="glassmorphism"></div>
                      <div className="plans">
                          <div className="plan-PRO">
                              <div className="space-between"></div>
                              <p className="tre-conseill-par-ta">Être conseillé par ta star du surf ou des pros.<br/>Et
                                  bien plus...</p>
                              <div className="price">
                                  <div className="overlap-group">
                                      <div className="priceNumber">10</div>
                                      <div className="dollar">$</div>
                                  </div>
                                  <div className="text-wrapper-2">/month</div>
                              </div>
                              <Link to={'/about'}>
                                  <div className="bouton-subscribe">
                                      <div className="text-wrapper-3">Subscribe now</div>
                                  </div>
                              </Link>

                              <div className="overlap">
                                  <div className="ellipse-invisible"></div>
                                  <div className="ellipse-little-blue"></div>
                                  <img className="back-view-of-two" src={sourceLogo} alt={""}/>
                                  <div className="text-wrapper-4">PRO</div>
                              </div>
                          </div>
                          <div className="plan-CLASSIC">
                              <div className="overlap">
                                  <div className="ellipse-invisible"></div>
                                  <div className="ellipse-little-blue"></div>
                                  <div className="text-wrapper">CLASSIC</div>
                                  <img className="friends-gathered-to" src={sourceLogo2} alt={""}/>
                              </div>
                              <div className="space-between"></div>
                              <p className="tre-conseill-par-ta">Être conseillé par ta star du surf ou des pros.<br/>Et
                                  bien plus...</p>
                              <div className="price">
                                  <div className="overlap-group">
                                      <div className="priceNumber2">5</div>
                                      <div className="text-wrapper-2">/month</div>
                                  </div>
                                  <div className="dollar2">$</div>
                              </div>
                              <Link to={'/about'}>
                                  <div className="bouton-subscribe">
                                      <div className="text-wrapper-4">Subscribe now</div>
                                  </div>
                              </Link>

                          </div>
                      </div>
                  </div>
              </div>
          </div>
      );
  }
}

export default PlansPage;
