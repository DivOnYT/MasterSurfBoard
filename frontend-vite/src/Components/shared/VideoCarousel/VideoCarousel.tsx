import React, {Component, createRef, useEffect, useRef, useState} from 'react';
import {Link} from "react-router-dom";
import Video from "../Video/Video"
import Slider from 'react-slick';

//Importing Resources
import './VideoCarousel.css';
import User from '../../../Resources/Icons/icon 2.png'
import Img1 from "../../../Resources/Images/screeen 1.png"
import Img2 from "../../../Resources/Images/screeen 1.png"
import Vid1 from "../../../Resources/Videos/Test.mp4";
import Vid2 from "../../../Resources/Videos/Vid2.mp4";
import Vid3 from "../../../Resources/Videos/Vid3.mp4";

const VideoCarousel = () => {
        const videoProperties = [
            {
                id: 1,
                avatar: User,
                description: "Simple Video 1",
                source: Vid3,
                imgBack: Img1,
                user: {
                    id: 1,
                    username: "DivOnYT"
                },
                stars: 2,
                likes: 100_000_000,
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
                imgBack: Img2,
                user: {
                    id: 2,
                    username: "Utilisateur9209"
                },
                stars: 5,
                likes: 100_050,
                comments: 200,
                postedDate: "30/09/2023",
                postedHour: "17:55",
                answers: [
                    {
                        user: "Test"
                    }
                ]

            },
        ]

        const settings = {
            dots: false,
            infinite: false,
            slidesToShow: 1,
            slidesToScroll: 1,
            vertical: true,
            verticalSwiping: true,
            initialSlide: 0,
            speed: 100,
            swipeToSlide: true, // Permet de faire glisser pour passer à la diapositive suivante
            arrows: false, // Masque les flèches de navigation (vous pouvez les activer si nécessaire)
        };

        const [swipe, setSwipe] = useState(null)

        const [countSwipe, SetCountSwipe] = useState(1)

        useEffect(() => {
            if (swipe === 'up') {
                SetCountSwipe(countSwipe+1)
            } else if (swipe === 'down') {
                SetCountSwipe(countSwipe-1)
            }

        }, [swipe]);


        return (
            <>
                <Slider {...settings} onSwipe={setSwipe}>
                    {videoProperties.map((videoObj) => {
                        return (
                            <Video key={videoObj.id} data={videoObj} countSwipe={countSwipe}/>

                        );

                        }
                    )}
                </Slider>
            </>
        );



};

export default VideoCarousel;
