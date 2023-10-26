import React, {Component, createRef, useEffect, useRef, useState} from 'react';
import Video from "../Video/Video"
import Slider from 'react-slick';

//Importing Resources
import './VideoCarousel.css';
import User from '../../../Resources/Icons/icon 2.png'
import Img1 from "../../../Resources/Images/screeen 1.png"
import Img2 from "../../../Resources/Images/screeen 1.png"
import Motivational from "../../../Resources/Videos/Vid3.mp4";
import Vid2 from "../../../Resources/Videos/Vid2.mp4";
import Vid3 from "../../../Resources/Videos/Motivation3.mp4";
import Vid4 from "../../../Resources/Videos/Motivation2.mp4";
import Motivation from "../../../Resources/Videos/Motivation_Message.mp4"
import ouidreams from "../../../Resources/Videos/oui.dreams.mp4"
import Motivation2 from "../../../Resources/Videos/Motivation5.mp4"

import Determination from "../../../Resources/Videos/Determination.mp4"
import naruto_citations from "../../../Resources/Videos/naruto_citations.mp4"
import one_hundred from "../../../Resources/Videos/one_hundred.mp4"

const VideoCarousel = () => {
    const [isPausedSlider, pauseSlider] = React.useState(false)
    console.log(isPausedSlider)
    const videoProperties = [
        {
            id: 0,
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
            id: 1,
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
        {
            id: 2,
            avatar: User,
            description: "Vidéo Caca 1",
            source: Determination,
            imgBack: null,
            user: {
                id: 3,
                username: "Caca123"
            },
            stars: 3,
            likes: 1_500,
            comments: 200,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]

        },
        {
            id: 3,
            avatar: User,
            description: "Vidéo Caca 1",
            source: Motivational,
            imgBack: null,
            user: {
                id: 3,
                username: "Caca123"
            },
            stars: 3,
            likes: 1_500,
            comments: 200,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]

        },
        {
            id: 4,
            avatar: User,
            description: "Motivate Me",
            source: Motivation,
            imgBack: null,
            user: {
                id: 4,
                username: "Motivate"
            },
            stars: 3,
            likes: 1_500,
            comments: 200,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]
        },
        {
            id: 5,
            avatar: User,
            description: "Motivation Oui.Dreams",
            source: ouidreams,
            imgBack: null,
            user: {
                id: 5,
                username: "oui.dreams"
            },
            stars: 3,
            likes: 1_000_000,
            comments: 100,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]
        },
        {
            id: 6,
            avatar: User,
            description: "Motvation Video",
            source: Motivation2,
            imgBack: null,
            user: {
                id: 6,
                username: "DailyMotivation"
            },
            stars: 3,
            likes: 100_500,
            comments: 300,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]

        },
        {
            id: 7,
            avatar: User,
            description: "Motvation Video",
            source: naruto_citations,
            imgBack: null,
            user: {
                id: 7,
                username: "DailyMotivation"
            },
            stars: 3,
            likes: 100_500,
            comments: 300,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]

        },
        {
            id: 8,
            avatar: User,
            description: "Motvation Video",
            source: one_hundred,
            imgBack: null,
            user: {
                id: 8,
                username: "DailyMotivation"
            },
            stars: 3,
            likes: 100_500,
            comments: 300,
            postedDate: "30/09/2023",
            postedHour: "17:55",
            answers: [
                {
                    user: "Me"
                }
            ]

        },
    ];

        const settings = {
            dots: false,
            infinite: false,
            initialSlide: 0,
            slidesToShow: 1,
            vertical: true,
            verticalSwiping: true,
            speed: 50,
            swipeToSlide: true, // Permet de faire glisser pour passer à la diapositive suivante
            swipe: isPausedSlider,
            arrows: false, // Masque les flèches de navigation (vous pouvez les activer si nécessaire)
            onSwipe: (value: any) => setSwipe(value),
        };

        const [swipe, setSwipe] = useState(null)

        const [countSwipe, SetCountSwipe] = useState(settings.initialSlide)



    useEffect(() => {
        if (swipe === 'up') {
            SetCountSwipe(countSwipe+1);
        } else if (swipe === 'down') {
            SetCountSwipe(countSwipe-1);
        }
        setSwipe(null)

    }, [swipe]);

    return (
        <>
            <div>
                <Slider {...settings}>
                    <Slider {...settings} >
                        {videoProperties.map((videoObj) => {
                                return (
                                    <Video
                                        key={videoObj.id}
                                        data={videoObj}
                                        countSwipe={countSwipe}
                                        initialSlide={settings.initialSlide}
                                        pauseSlider={[isPausedSlider, pauseSlider]}
                                    />
                                );

                            }
                        )}
                    </Slider>

                </Slider>
            </div>
        </>
    );




};

export default VideoCarousel;
