import React, { useEffect } from "react";
import sun from '../images/sun_flare_2.png'
import mercury from '../images/mercury.png'
import venus from '../images/venus.png'
import earth from '../images/earth.png'
import mars from '../images/mars.png'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger';
import {BrowserRouter as Router, Switch, Route, Link, Redirect} from "react-router-dom"



function Home(){
    
    useEffect(() => {
       
       
    }, []);



    return(
        <div className="home">
            <div className="planets">
                <img className="mercury" src={mercury} alt="" />
                <img className='venus  'src={venus} alt="" />
                <img className='earth ' src={earth} alt="" />
                <img className='mars ' src={mars} alt="" />
            </div>
            <div className="home-title title-hidden">
                <div className="title">
                    <h2>Tarek <span className="Aykour">Aykour</span></h2>
                    <h2>Full stack <span className="web-dev">Web developer</span></h2>
                    <h2>Marketing <span className="specialist">specialist</span></h2>
                </div>
                <div className="buttons">
                    <a className="portfolio-btn" href="#portfolio">Portfolio</a>
                    <a className="about-btn" href="#about">About</a>

                </div>
            </div>
            <div className="scroll">
              
            </div>
        </div>
    )
}



export default Home