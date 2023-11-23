// @ts-ignore
import React, {Component, useState} from 'react';
import './App.css';
import {Routes, Route} from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage'
import Page404 from './Pages/Page404/Page404'
import BeginnerPage from './Pages/Beginner/Beginner'
import Videos from './Pages/Videos/Videos'
import About from './Pages/About/About'
import NavBar from "./Components/shared/NavBar/NavBar"
import Footer from "./Components/shared/Footer/Footer"
import PlansPage from "./Pages/Plans/Plans"
import VideosPage from "./Pages/Videos/Videos"
import UserPortal from "./Pages/UserPortal/UserPortal"


const App = () => {
    const [navBarOpen, setNavBarOpen] = useState(false)
    return (
        <div>
            <NavBar isOpened={navBarOpen} setOpened={setNavBarOpen}/>
            <div className={'App'}>
                <Routes>
                    <Route path={'/'} element={<HomePage navBarOpened={navBarOpen}/>}/>
                    <Route path={'/beginner'} element={<BeginnerPage/>}/>
                    <Route path={'/plans'} element={<PlansPage/>}/>
                    <Route path={'/watch'} element={<VideosPage/>}/>
                    <Route path={"/account/"}>
                        <Route path={'me/'} element={<Page404/>}/>
                        <Route path={'*'} element={<UserPortal/>}/>
                    </Route>
                    <Route path={'/watch'} element={<Videos/>}/>
                    <Route path={'/about'} element={<About/>}/>
                    <Route path={'*'} element={<Page404/>}/>
                </Routes>
            </div>
            <Footer/>
        </div>
    );
}


export default App;
