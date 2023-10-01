import React, { Component } from 'react';
import {Link} from "react-router-dom";
import Video from "../Video/Video"

//Importing Resources
import './VideoCarousel.css';
import Vid1 from "../../../Resources/Videos/Vid1.mp4";
import Vid2 from "../../../Resources/Videos/Vid2.mp4";
import User from '../../../Resources/Icons/icon 2.png'

class VideoCarousel extends Component{
    render() {

        const videoProperties = [
            {
                id: 1,
                avatar: User,
                description: "Simple Video 1",
                source: Vid1,
                user: {
                    id: 1,
                    username: "DivOnYT"
                },
                stars: 2,
                likes: 10_000,
                comments: 5_000,
                postedDate: "30/09/2023",
                postedHour: "17:35",
                answers: [
                    {
                        user: "Test"
                    }
                ]

            },
                        {
                id: 2,
                avatar: User,
                description: "Simple Video 2",
                source: Vid2,
                user: {
                    id: 2,
                    username: "Utilisateur9209"
                },
                stars: 1,
                likes: 150_050,
                comments: 200,
                postedDate: "30/09/2023",
                postedHour: "17:35",
                answers: [
                    {
                        user: "Test"
                    }
                ]

            },
        ]

        return (
            <div>
                {videoProperties.map((videoObj) => {
                    return (
                        <Video data={videoObj}/>
                    )
                })}
            </div>
        );
    }
}

export default VideoCarousel;
