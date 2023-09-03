import React, {Component, useState} from 'react';
import './App.css';
import {Routes, Route} from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage.tsx';
import Page404 from './Pages/Page404/Page404.tsx'
import BeginnerPage from './Pages/Beginner/Beginner.tsx';
import Videos from './Pages/Videos/Videos.tsx';
import About from './Pages/About/About.tsx';
import NavBar from "./Components/shared/NavBar/NavBar.tsx";
import Footer from "./Components/shared/Footer/Footer.tsx";
import PlansPage from "./Pages/Plans/Plans.tsx";
import VideosPage from "./Pages/Videos/Videos.tsx";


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
                    <Route path={'/account/*'} element={<VideosPage/>}/>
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
