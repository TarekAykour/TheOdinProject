import React, {useState,useEffect} from "react";
import { Link } from "react-router-dom";
import useWindowSize from "./useWindowSize";
import projects from '../projects.json'

import * as THREE from 'three'
import milkyway from '../images/milkyway_pixa.webp'




function Portfolio() {
    const [webDevActive, setWebDev] = useState(true)

    useEffect(()=> {
        const observer = new IntersectionObserver((entries)=> {
            entries.forEach((entry)=> {
                // else statement makes it so that it will show
                // multiple times
                if(entry.isIntersecting){
                    entry.target.classList.add('show-project')
                    // entry.target.classList.remove('hidden')
                    
                }
                else {
                    entry.target.classList.remove('show-project')
                    // entry.target.classList.add('hidden')
                   
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hidden-project')
        hiddenElements.forEach((el)=> observer.observe(el));


    },[])

    
    
    return(
        <div className="portfolio-page">
            {/* <img src={milkyway} alt="" /> */}
            <section>
                <div className="portfolio-header web-dev-active">
                    {webDevActive ? <h2>Web-dev Portfolio</h2> : <h2>Marketing</h2>}
                    <div className="underline"></div>
                </div>
                <div className="portfolios web-dev-active">
                    {projects.map((project)=> {
                        return(
                            <div className="project hidden-project" key={project.id}>
                                <div className="project-head">
                                    <h1>{project.name}</h1>
                                </div>
                                <div className="project-body">
                                   <div className="image-container">
                                   { project.images.map((image,index)=> {
                                        return(
                                            <img key={index} className="project-image" src={require(`../images/projects/${image.split('/')[0]}/${image.split('/')[1]}`)} alt="" />
                                        )
                                    })}
                                    <div className="image-background"></div>
                                   </div>
                                    <div className="info">
                                        <div className="summary">
                                            <h3>Summary</h3>
                                            <p>{project.description}</p>
                                        </div>
                                        <div className="tech">
                                            <h3>Technologies</h3>
                                            {
                                                project.technologies.map((tech)=>
                                                    <li key={Math.random()}><p>{tech}</p></li>
                                                )
                                            }
                                        </div>
                                        <div className="links">
                                            <a href={project.github} className="github">Github</a>
                                            <a href={project.link} className="live">Live</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>
        </div>
    )
}


export default Portfolio;