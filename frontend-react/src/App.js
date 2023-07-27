import React, {Component, useState} from 'react';
import './App.css';
import {Routes, Route} from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage';
import Page404 from './Pages/Page404/Page404'
import Calculator from './Pages/Calculator/Calculator';
import SurfChooser from './Pages/SurfChooser/SurfChooser';
import About from './Pages/About/About';
import NavBar from "./Components/shared/NavBar/NavBar.tsx";
import Footer from "./Components/shared/Footer/Footer";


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
