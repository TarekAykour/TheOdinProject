import React, {useState,useEffect} from "react";
import { Link } from "react-router-dom";
import useWindowSize from "./useWindowSize";
import gsap from 'gsap'


function Nav(){
    const [open,setOpen] = useState(false)
    const size = useWindowSize();
    const [isSticky, setIsSticky] = useState(false);
    
    useEffect(() => {
        function handleScroll() {
          if (window.pageYOffset >= 50) {
            setIsSticky(true);
          } else {
            setIsSticky(false);
          }
        }
    
        window.addEventListener('scroll', handleScroll);
    
        // Clean up the event listener when the component unmounts
        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
      }, []);


    return(
        <nav>
            <ul className={`site-nav ${isSticky ? 'sticky' : ''}`}>
            <li><a href="#home">Home</a></li>
                <li><a href="#portfolio" >Portfolio</a></li>
                <li><a href="#about" >About</a></li>
                <li><a href="#contact" >Contact</a></li>
            </ul>
        </nav>
    )
}


export default Nav