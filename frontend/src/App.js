import React, { Component } from 'react';
import './App.css';
import {Routes, Route} from "react-router-dom";
import HomePage from "./Pages/HomePage/HomePage";

class App extends Component{
  render() {
    return (
      <div>
        <Routes>
          <Route path={"/"} element={<HomePage/>}/>
        </Routes>
      </div>
    );
  }
}

export default App;
