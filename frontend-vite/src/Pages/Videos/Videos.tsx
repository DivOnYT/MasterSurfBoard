import React, { Component } from 'react';
import './Videos.css';

import SurfBackground from '../../Resources/Images/SurfingImage1.png'

class VideosPage extends Component{
    render() {
        document.title = "SurfMaster - Watch Videos"
        return (
            <div className="watch-videos">
                <div className="overlap-wrapper">
                    <div className="overlap">
                        <div className="image"><img className="surfing" src={SurfBackground} alt={""}/></div>
                        <div className="glassmorphism">
                            <div className="scroll-frame">
                                <div className="overlap-group">
                                    <div className="interactions">
                                        <img className="favorite" src="img/favorite.svg"/>
                                        <img className="speech-bubble" src="img/speech-bubble.png"/>
                                        <img className="forward-arrow" src="img/forward-arrow.png"/>
                                        <img className="more" src="img/more.png"/>
                                        <div className="text-wrapper">17,0 K</div>
                                        <div className="div">656</div>
                                    </div>
                                    <img className="surboard" src="img/surboard-1.svg"/>
                                    <div className="user">
                                        <img className="icon" src="img/icon-2.png"/>
                                        <div className="text-wrapper-2">Follow</div>
                                        <div className="text-wrapper-3">Utilisateur9209</div>
                                        <p className="p">J’aimerais avoir des conseils sur mon surf et en particulier
                                            ...</p>
                                        <div className="ellipse"></div>
                                        <div className="notes">
                                            <img className="star" src="img/image.png"/>
                                            <img className="img" src="img/star-4.png"/>
                                            <img className="star-2" src="img/star-3.png"/>
                                            <img className="star-3" src="img/star.png"/>
                                            <img className="star-4" src="img/star-2.png"/>
                                        </div>
                                        <div className="answers">
                                            <div className="text-wrapper-4">1 Answer</div>
                                            <img className="reply-all-arrow" src="img/reply-all-arrow.png"/>
                                        </div>
                                        <div className="uploaded">
                                            <img className="upload" src="img/upload.png"/>
                                            <div className="text-wrapper-5">1 hour ago</div>
                                        </div>
                                    </div>
                                    <div className="rectangle"></div>
                                </div>
                            </div>
                            <div className="text-wrapper-6">Help us by Donate</div>
                            <div className="profil">
                                <div className="overlap-2">
                                    <img className="icon-2" src="img/icon-3.png"/>
                                    <div className="text-wrapper-7">Utilisateur9209</div>
                                </div>
                                <div className="nav-items">
                                    <div className="item">
                                        <img className="img-2" src="img/group.png"/>
                                        <div className="text-wrapper-8">My Profil</div>
                                    </div>
                                    <div className="item">
                                        <img className="img-2" src="img/element-3.png"/>
                                        <div className="text-wrapper-8">Your Sub</div>
                                    </div>
                                    <div className="item">
                                        <img className="img-2" src="img/activity.png"/>
                                        <div className="text-wrapper-8">Your Activity</div>
                                    </div>
                                    <div className="item">
                                        <img className="img-2" src="img/bookmark.png"/>
                                        <div className="text-wrapper-8">Your Videos</div>
                                    </div>
                                    <div className="item">
                                        <img className="img-2" src="img/setting-2.png"/>
                                        <div className="text-wrapper-8">Settings</div>
                                    </div>
                                </div>
                                <img className="logout" src="img/logout.png"/>
                                <div className="text-wrapper-9">Log out</div>
                            </div>
                            <img className="hand-holding-heart" src="img/hand-holding-heart.png"/>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default VideosPage;
