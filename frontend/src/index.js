import React, {StrictMode} from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import {BrowserRouter} from "react-router-dom";
import App from "./App";
import NavBar from "./Components/shared/NavBar/NavBar";
import Footer from "./Components/shared/Footer/Footer";

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <BrowserRouter>
      <NavBar/>
      <App/>
      <Footer/>
    </BrowserRouter>
  </StrictMode>
);