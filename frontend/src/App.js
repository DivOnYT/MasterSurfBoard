import React, { Component } from 'react';
import './App.css';
import {Routes, Route} from "react-router-dom";
import HomePage from "./Pages/HomePage/HomePage";
import NavBar from "./Components/shared/NavBar/NavBar";
import Page404 from './Pages/Page404/Page404'
import Calculator from "./Pages/Calculator/Calculator";
import SurfChooser from "./Pages/SurfChooser/SurfChooser";
import About from "./Pages/About/About";


class App extends Component{
  render() {
    return (
      <div>
        <Routes>
          <Route path={"/"} element={<HomePage/>}/>
          <Route path={"/e-calculator"} element={<Calculator/>}/>
          <Route path={"/surf-chooser"} element={<SurfChooser/>}/>
          <Route path={"/about"} element={<About/>}/>
          <Route path={"*"} element={<Page404/>}/>
        </Routes>
      </div>
    );
  }
}

export default App;
