import React, {Component, useEffect} from 'react';
import Comment from "../Comment/Comment"
import "./CommentSection.css"

import User from '../../../Resources/Icons/icon 2.png'
import Heart from '../../../Resources/Icons/heart1.png'
import VerifiedBadge from '../../../Resources/Icons/VerifiedBadge.png'

const CommentSection = ({data}: any) => {

    const commentProperties = [
        {
            id: 0,
            comment: "Commentaire 1",
            likes: 10_000,
            user: {
                id: 1,
                username: "DivOnYT",
                avatar: User,
                verified: true,
                tags: [
                    {
                        "ProSurfer": true
                    },
                    {
                        "LiteSurfer": true
                    }
                ]
            },
            postedDate: "30/09/2023",
            postedHour: "17:35"

        },
        {
            id: 1,
            comment: "Nul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clip",
            likes: 200,
            user: {
                id: 1,
                username: "AuDeDe",
                avatar: User,
                verified: false,
                tags: [
                    {
                        "ProSurfer": false
                    },
                    {
                        "LiteSurfer": true
                    }
                ]
            },
            postedDate: "30/09/2023",
            postedHour: "17:40"

        },
        {
            id: 2,
            comment: "Nul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clipNul ce clip",
            likes: 200,
            user: {
                id: 1,
                username: "AuDeDe",
                avatar: User,
                verified: false,
                tags: [
                    {
                        "ProSurfer": false
                    },
                    {
                        "LiteSurfer": true
                    }
                ]
            },
            postedDate: "30/09/2023",
            postedHour: "17:40"

        },
    ];

    return (
        <div className={"commentaires"}>
            <div className={"div"}>
                <div className={"rectangle-2"}></div>
                <div className={"closeComments"} onClick={() => data(false)}></div>
                <div className={"CommentsList"}>
                    {commentProperties.map((commentObj) => {
                        return (
                            <Comment key={commentObj.id} data={commentObj}/>
                        );
                    })}
                </div>
            </div>
        </div>
    );



};

export default CommentSection;
