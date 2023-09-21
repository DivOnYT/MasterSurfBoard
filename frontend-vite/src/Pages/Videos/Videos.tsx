import React, { Component } from 'react';
import {Link} from "react-router-dom";

//Importing Resources
import './Videos.css';
import favorite from '../../Resources/Icons/Favorite.svg'
import Element from '../../Resources/Icons/element-3.svg'
import Forward from '../../Resources/Icons/Forward Arrow.png'
import HoldingHeart from '../../Resources/Icons/Hand Holding Heart.png'
import User from '../../Resources/Icons/icon 2.png'
import Logout from '../../Resources/Icons/logout.svg'
import MoreOptions from '../../Resources/Icons/More.png'
import Settings from '../../Resources/Icons/settings.svg'
import SpeechBubble from '../../Resources/Icons/Speech Bubble.png'
import ReplyAll from '../../Resources/Icons/Reply All Arrow.png'
import star from '../../Resources/Icons/Star.png'
import Logo from '../../Resources/Icons/surboard 1.svg'
import Upload from '../../Resources/Icons/Upload.png'
import Save from '../../Resources/Icons/vuesax-linear-bookmark.svg'
import Activity from '../../Resources/Icons/activity.svg'
import Home from '../../Resources/Icons/Home.svg'
import VideoImg from '../../Resources/Images/screeen 1.png'

class VideosPage extends Component{
    render() {
        document.title = "SurfMaster - Watch Videos"
        return (
            <div className="watch-videos">
                <div className="overlap-wrapper">
                    <div className="overlap">
                        <div className="glassmorphism">
                            <div className="scroll-frame">
                                <div className={'VideoImg'}></div>
                                <div className="overlap-group">
                                    <div className="interactions">
                                        <img className="favorite" src={favorite} alt={'Favorite'}/>
                                        <img className="speech-bubble" src={SpeechBubble} alt={'SpeechBubble'}/>
                                        <img className="forward-arrow" src={Forward} alt={'Forward arrow'}/>
                                        <img className="more" src={MoreOptions} alt={'MoreOptions'}/>
                                        <div className="text-wrapper">17,0 K</div>
                                        <div className="div">656</div>
                                    </div>
                                    <Link to={'/about'}>
                                        <img className="surboard" src={Logo} alt={'Logo'}/>
                                    </Link>
                                    <div className="user">
                                        <Link to={'/userId'}>
                                            <img className="icon" src={User} alt={'User Icon'}/>
                                            <div className="text-wrapper-3">Utilisateur9209</div>
                                        </Link>
                                        <div className="text-wrapper-2">Follow</div>

                                        <p className="p">J’aimerais avoir des conseils sur mon surf et en
                                            particulier
                                            ...</p>

                                        <div className="ellipse"></div>
                                        <Link to={'/videoId/review'}>
                                            <div className="notes">
                                                <img className="star" src={star} alt={'Star'}/>
                                                <img className="img" src={star} alt={'Star'}/>
                                                <img className="star-2" src={star} alt={'Star'}/>
                                                <img className="star-3" src={star} alt={'Star'}/>
                                                <img className="star-4" src={star} alt={'Star'}/>
                                            </div>
                                        </Link>
                                        <Link to={'/videoId/answers'}>
                                            <div className="answers">
                                                <div className="text-wrapper-4">1 Answer</div>
                                                <img className="reply-all-arrow" src={ReplyAll} alt={'ReplyAll'}/>
                                            </div>
                                        </Link>
                                        <div className="uploaded">
                                            <img className="upload" src={Upload} alt={'Upload'}/>
                                            <div className="text-wrapper-5">1 hour ago</div>
                                        </div>
                                    </div>
                                    <div className="rectangle"></div>
                                </div>
                            </div>
                            <div className="profil">
                                <div className="overlap-2">
                                    <img className="icon-2" src={User} alt={'User Icon'}/>
                                    <div className="text-wrapper-7">Utilisateur9209</div>
                                </div>
                                <div className="nav-items">
                                    <Link to={'/me/profil'}>
                                        <div className="item">
                                            <img className="img-2" src={Home} alt={'Home'}/>
                                            <div className="text-wrapper-8">My Profil</div>
                                        </div>
                                    </Link>
                                    <Link to={'/me/sub'}>
                                        <div className="item">
                                            <img className="img-2" src={Element} alt={'Your Subscription'}/>
                                            <div className="text-wrapper-8">Your Sub</div>
                                        </div>
                                    </Link>
                                    <Link to={'/me/activity'}>
                                        <div className="item">
                                            <img className="img-2" src={Activity} alt={'Activity Check'}/>
                                            <div className="text-wrapper-8">Your Activity</div>
                                        </div>
                                    </Link>
                                    <Link to={'/me/Videos'}>
                                        <div className="item">
                                            <img className="img-2" src={Save} alt={'Save'}/>
                                            <div className="text-wrapper-8">Your Videos</div>
                                        </div>
                                    </Link>
                                    <Link to={'/me/settings'}>
                                        <div className="item">
                                            <img className="img-2" src={Settings} alt={'Settings'}/>
                                            <div className="text-wrapper-8">Settings</div>
                                        </div>
                                    </Link>
                                </div>
                                <Link to={'/me/logout'}>
                                    <img className="logout" src={Logout} alt={'Logout Icon'}/>
                                    <div className="text-wrapper-9">Log out</div>
                                </Link>
                            </div>
                            <Link to={'/about'}>
                                <div className="text-wrapper-6">Help us by Donate</div>
                                <img className="hand-holding-heart" src={HoldingHeart} alt={'HoldingHeart'}/>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default VideosPage;
