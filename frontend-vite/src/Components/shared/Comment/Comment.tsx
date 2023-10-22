import React, { Component } from 'react';
import "./Comment.css"


import User from '../../../Resources/Icons/icon 2.png'
import Heart from '../../../Resources/Icons/heart1.png'
import VerifiedBadge from '../../../Resources/Icons/VerifiedBadge.png'

const Comment = (data: any) => {
    const {
        id,
        comment,
        user,
        postedDate,
        postedHour
    } = data.data

    return (
        <>

        </>
    );



};

export default Comment;
