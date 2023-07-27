import React, {Component, useState} from 'react';
import './App.css';
import {Routes, Route} from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage.tsx';
import Page404 from './Pages/Page404/Page404.tsx'
import Calculator from './Pages/Calculator/Calculator.tsx';
import SurfChooser from './Pages/SurfChooser/SurfChooser.tsx';
import About from './Pages/About/About.tsx';
import NavBar from "./Components/shared/NavBar/NavBar.tsx";
import Footer from "./Components/shared/Footer/Footer.tsx";


const App = () => {
    const [navBarOpen, setNavBarOpen] = useState(false)
    return (
        <div>
            <NavBar isOpened={navBarOpen} setOpened={setNavBarOpen}/>
            <div className={'App'}>
                <Routes>
                    <Route path={'/'} element={<HomePage navBarOpened={navBarOpen}/>}/>
                    <Route path={'/e-calculator'} element={<Calculator/>}/>
                    <Route path={'/surf-chooser'} element={<SurfChooser/>}/>
                    <Route path={'/about'} element={<About/>}/>
                    <Route path={'*'} element={<Page404/>}/>
                </Routes>
            </div>
            <Footer/>
        </div>
    );
}


export default App;
