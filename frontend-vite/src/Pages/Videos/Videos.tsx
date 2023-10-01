import React, { Component } from 'react';
import {Link} from "react-router-dom";
import VideoCarousel from "../../Components/shared/VideoCarousel/VideoCarousel";

//Importing Resources
import './Videos.css';
import Element from '../../Resources/Icons/element-3.svg'
import HoldingHeart from '../../Resources/Icons/Hand Holding Heart.png'
import User from '../../Resources/Icons/icon 2.png'
import Logout from '../../Resources/Icons/logout.svg'
import Settings from '../../Resources/Icons/settings.svg'
import Save from '../../Resources/Icons/vuesax-linear-bookmark.svg'
import Activity from '../../Resources/Icons/activity.svg'
import Home from '../../Resources/Icons/Home.svg'


class VideosPage extends Component{
    render() {
        document.title = "SurfMaster - Watch Videos"
        return (
            <div className="watch-videos">
                <div className="overlap-wrapper">
                    <div className="overlap">
                        <div className="glassmorphism">

                            <VideoCarousel/>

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
