//Importing Resources
import {Link} from "react-router-dom";
import React, {useEffect} from "react";
import ReactPlayer from "react-player";
import { formatDistanceToNow, parse } from "date-fns"; // Importez la fonction formatDistanceToNow
import './Video.css';
import CommentSection from "../CommentSection/CommentSection";

import favorite from '../../../Resources/Icons/Favorite.svg'
import favoriteLiked from '../../../Resources/Icons/Favorite_liked.png'
import Forward from '../../../Resources/Icons/Forward Arrow.png'
import User from '../../../Resources/Icons/icon 2.png'
import MoreOptions from '../../../Resources/Icons/More.png'
import SpeechBubble from '../../../Resources/Icons/Speech Bubble.png'
import ReplyAll from '../../../Resources/Icons/Reply All Arrow.png'
import star from '../../../Resources/Icons/Star.png'
import Logo from '../../../Resources/Icons/surboard 1.svg'
import Upload from '../../../Resources/Icons/Upload.png'

const Video = (data: any) => {
    const {
        id,
        avatar,
        description,
        source,
        imgBack,
        user,
        stars,
        likes,
        comments,
        postedDate,
        postedHour,
        answers
    } = data.data

    const [isPausedSlider, pauseSlider] = data.pauseSlider

    const SwipeCount = data.countSwipe

    const initialSlide = data.initialSlide

    const maxDescriptionSize = 16;


    const initializeNotes = (stars: any) => {
        const roundedStars = Math.round(stars);
        const newIsStars = {};
        for (let i = 0; i < 5; i++) {
            newIsStars[i] = false;
        }

        for (let i = 0; i < roundedStars; i++) {
            newIsStars[i] = true;
        }
        return newIsStars
    }

    const [isStars, setIsStars] = React.useState(initializeNotes(stars))

    const [VideoPlaying, SetVideoPlaying] = React.useState(false);

    const [Duration, SetDuration] = React.useState(0)

    const [isLiked, SetIsLiked] = React.useState(false)

    const [isCommentairesOpened, setCommentaireOpened] = React.useState(false)

    const maxWidth = 547

    const [isReady, SetIsReady] = React.useState(false)


    const roundDecimal = (nombre: any, precision: any) => {
        /*
        Permet de faire des chiffres a virgule dans les likes et commentaires exemple:
         -> 10.5 K de likes
          -> 1.5 M de likesialSlide: 2,
         */
        const nbrStr = nombre.toString()
        const nbr = parseFloat(nbrStr.slice(0, nbrStr.length - precision + 1))
        const tmp = Math.pow(10, -1);
        return nbr * tmp;
    }

    const numberMaker = (likes: any) => {
        /*
        Permet de faire automatiquement le nombre de likes 10 K, 1 M, 656 etc
         */
        likes = parseFloat(likes)
        if (likes >= 1_000_000) {
            return roundDecimal(likes, 6).toString() + " M"
        } else if (likes >= 1_000) {
            return roundDecimal(likes, 3).toString() + " K"
        }
        return likes
    }

    const makeDescription = (description: string) => {
        /*
        Permet de faire une description pas trop longue
         */
        description = description.slice(0, maxDescriptionSize) + " ..."
        return description
    }

    const getAnswers = (answers: any) => {
        return answers.length.toString() + " Answers"
    }

    const getDate = (postedDate: string, postedHour: string) => {
        // Analysez les chaînes de date et d'heure en objets Date
        const parsedDate = parse(postedDate, "dd/MM/yyyy", new Date());
        const parsedHour = parse(postedHour, "HH:mm", new Date());

        // Combinez les objets Date en une seule date avec l'heure
        const postedDateTime = new Date(parsedDate.getFullYear(), parsedDate.getMonth(), parsedDate.getDate(), parsedHour.getHours(), parsedHour.getMinutes());

        // Obtenez la différence entre la date actuelle et la date de publication
        const difference = formatDistanceToNow(postedDateTime, {addSuffix: true, includeSeconds: true});

        return difference;
    };

    const pauseVideo = () => {
        SetVideoPlaying(false)
    }

    const changeStatus = () => {
        SetVideoPlaying(!VideoPlaying)
    }

    const like = () => {
        /*
        let favLiked = document.getElementsByClassName("favoriteLiked")[id-1];
        let fav = document.getElementsByClassName("favorite")[id-1];
        let liked = !isLiked
        SetIsLiked(liked)
        if (liked) {
            favLiked.style.display = "none";
            fav.style.display = "block";
        } else {
            favLiked.style.display = "block";
            fav.style.display = "none";
        }
         */
        let like = document.getElementsByClassName("like")[id]
        if (isLiked === false) {
            like.classList.toggle('anim-like');
            SetIsLiked(!isLiked)
            like.style.backgroundPosition = 'right';
        } else {
            SetIsLiked((!isLiked))
            like.style.backgroundPosition = 'left';
        }
        like.addEventListener('animationend', () => {
            like.classList.toggle('anim-like');
        });



    };

    const progress = (data: any) => {
        const progressBar = document.getElementsByClassName("progressBar")[id]

        if (data.played == 1) {
            progressBar.style.width = "0%";

        }else{
            progressBar.style.width = (data.played*maxWidth).toString()+"px"

        }
    };

    const onReady = () => {
        if (!isReady) {
            SetIsReady(true)
        }
    }

    useEffect(() => {
        if (isCommentairesOpened) {
            pauseVideo()
            pauseSlider(false)
        }
        else {
            pauseSlider(true)
            SetVideoPlaying(true)
        }
    }, [isCommentairesOpened]);



    useEffect(() => {
        if (SwipeCount === id - initialSlide && isReady && isCommentairesOpened == false) {
            SetVideoPlaying(true)
        } else {
            pauseVideo()
        }
    }, [SwipeCount, isReady]);

    return (

        <div className="scroll-frame">
            {isCommentairesOpened &&
              <CommentSection data={setCommentaireOpened}/>
            }
            <div onClick={changeStatus} onDoubleClick={like}>
                <ReactPlayer

                    url={source}
                    controls={false}
                    playing={VideoPlaying}
                    onProgress={progress}
                    onDuration={SetDuration}
                    width={576}
                    height={1024}
                    className={"imgBack"}
                    preload={"auto"}
                    volume={1}
                    onReady={onReady}
                    onStart={() => console.log('onStart')}
                />
            </div>
            <div className="overlap-group">
                <div className="interactions">
                    <div className={'like'} onClick={like}></div>
                    <img className="speech-bubble" src={SpeechBubble} alt={'SpeechBubble'}
                         onClick={() => setCommentaireOpened(true)}/>
                    <img className="forward-arrow" src={Forward} alt={'Forward arrow'}/>
                    <img className="more" src={MoreOptions} alt={'MoreOptions'}/>
                    <div className="text-wrapper">{numberMaker(likes)}</div>
                    <div className="comments">{numberMaker(comments)}</div>
                </div>
                <Link to={'/about'}>
                    <img className="surboard" src={Logo} alt={'Logo'}/>
                </Link>
                <div className="user">
                    <Link to={'/userId'}>
                        <img className="icon" src={User} alt={'User Icon'}/>
                        <div className="text-wrapper-3">{user.username}</div>
                    </Link>
                    <div className="text-wrapper-2">Follow</div>

                    <p className="p">{makeDescription(description)}</p>

                    <div className="ellipse"></div>
                    {isStars[0] &&
                      <Link to={'/videoId/review'}>
                        <div className="notes">
                          <img className={`${isStars[0] ? "hide-star" : "show-star"} star`} src={star} alt={'Star'}/>
                          <img className={` ${isStars[1] ? "hide-star" : "show-star"} img`} src={star} alt={'Star'}/>
                          <img className={` ${isStars[2] ? "hide-star" : "show-star"} star-2`} src={star} alt={'Star'}/>
                          <img className={` ${isStars[3] ? "hide-star" : "show-star"} star-3`} src={star} alt={'Star'}/>
                          <img className={`${isStars[4] ? "hide-star" : "show-star"} star-4 `} src={star} alt={'Star'}/>

                        </div>
                      </Link>
                    }
                    <Link to={'/videoId/answers'}>
                        <div className="answers">
                            <div className="text-wrapper-4">{getAnswers(answers)}</div>
                            <img className="reply-all-arrow" src={ReplyAll} alt={'ReplyAll'}/>
                        </div>
                    </Link>
                    <div className="uploaded">
                        <img className="upload" src={Upload} alt={'Upload'}/>
                        <div className="text-wrapper-5">{getDate(postedDate, postedHour)}</div>
                    </div>
                </div>
                <div className="progressBar"></div>
            </div>
        </div>
    );
};

export default Video;
