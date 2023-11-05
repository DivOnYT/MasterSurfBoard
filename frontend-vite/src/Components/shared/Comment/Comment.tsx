import React, {Component, useEffect} from 'react';
import "./Comment.css"


import User from '../../../Resources/Icons/icon 2.png'
import Heart from '../../../Resources/Icons/heart1.png'
import VerifiedBadge from '../../../Resources/Icons/VerifiedBadge.png'
import Surftag from "../../../Resources/Images/Tags/Surfer PRO Tag.png"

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

    const [commentCursor, setCommentCursor] = (comment.length < 200) ? React.useState('auto') : React.useState('pointer')

    const [activeComment, setActiveComment] = (comment.length < 200) ? React.useState(comment) : React.useState(comment.substring(0, 200) + " ...")

    const activateTags = () => {
        for (let x=0; x == x+1; x<user.tags.length){
            console.log(user.tags[x])
        }
    }

    const handleCommentClick = () => {
        if (activeComment.length- "  ...".length < 200) {
            setActiveComment(comment)
        }else {
            setActiveComment(comment.substring(0, 200) + " ...")
        }
    }

    useEffect(() => {
        activateTags()
    }, []);

    return (
        <div>
            <div
                className={`frame-comment ${((activeComment.length - 5 < 200 && comment.length > 200)) ? 'desexpended' : 'expended'}`}>
                <img className="CommentAvatar" alt={"Avatar of " + user.username} src={user.avatar}/>
                <div className="text-wrapper">{user.username}</div>
                <div className="overlap-group">
                    <p className="CommentText" style={{cursor: commentCursor}}>
                        {activeComment}
                    </p>
                    <div className={"ShowHideFrame"}>
                        <img className="heart" alt="Heart" src={Heart}/>
                        {(activeComment.length > 200) &&
                          <p onClick={handleCommentClick}
                             className={"hideMoreComment"}>{(activeComment.length - 5 < 200 && comment.length > 200) ? "-- Show More --" : "-- Hide More --"}</p>
                        }
                    </div>
                </div>

                <div className="text-wrapper-2">6j</div>
                {isVerified &&
                  <img className="verified-badge" alt="Verified badge" src={VerifiedBadge}/>
                }
                <img className="surfer-PRO-tag" alt="Surfer PRO tag" src={Surftag}/>


            </div>
        </div>

    );



};

export default Comment;
