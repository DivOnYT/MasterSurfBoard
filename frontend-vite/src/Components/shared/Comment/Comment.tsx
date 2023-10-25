import React, {Component, useEffect} from 'react';
import "./Comment.css"


import User from '../../../Resources/Icons/icon 2.png'
import Heart from '../../../Resources/Icons/heart1.png'
import VerifiedBadge from '../../../Resources/Icons/VerifiedBadge.png'

const Comment = (data: any) => {
    const {
        id,
        comment,
        likes,
        user,
        postedDate,
        postedHour
    } = data.data

    const isVerified = user.verified

    const activateTags = () => {
        for (let x=0; x == x+1; x<user.tags.length){
            console.log(user.tags[x].bool)
        }
    }

    return (
        <>
            <div className={"Comment"}>

                <div className={"UserSection"}>
                    <img className={"UserAvatar"} src={user.avatar} alt={user.username+" Avatar"}></img>
                    <h3 className={"UserUsername"}>{user.username}</h3>
                </div>
                <div className={"CommentSection"}>
                    <p>{comment}</p>
                    <img src={Heart} alt={"Like the "+ user.username+" Comment"} className={"CommentSectionHeart"}></img>
                </div>

            </div>
        </>
    );



};

export default Comment;
