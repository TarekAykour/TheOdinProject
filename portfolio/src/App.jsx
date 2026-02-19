import logo from './logo.svg';
import './index.css';
import './App.css'
import React, { Component,useEffect, useState } from "react";
import {BrowserRouter as Router, Switch, Route, Link, Redirect} from "react-router-dom"
import { render } from "react-dom";

import sunFlareImage from './images/sun_flare.jpg'; // Import the image
import earth from './images/earth.png'; // Import the image
import mars from './images/mars.png'; // Import the image
import jupiter from './images/jupiter.png'; // Import the image

import Nav from './components/nav';

import About from './components/About';
import Home from './components/Home'
import Portfolio from './components/Portfolio';
import gsap from 'gsap'
import Contact from './components/Contact';



function App() {

  const tl = gsap.timeline({defaults: {duration: 1}})
  return (
    <div className="container">
            < Nav />
            <div id="home" className='page'><Home/></div>
            <div id="portfolio" className='page'><Portfolio/></div>
            <div id="about" className='page'><About/></div>
            <div id="contact" className='page'><Contact/></div>
    </div>
  );
}

export default App;
