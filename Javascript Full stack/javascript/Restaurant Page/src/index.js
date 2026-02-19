import {Nav} from "./nav.js";
import { Contact } from "./Contact.js";
import { Home } from "./Home.js";


const App = () => {
    const navContainer = document.createElement('nav');

    const navMarkup = `
     <nav>
         <ul class='nav-links'>
             <li>Home</li>
             <li>Menu</li>
             <li><a href="#">Contact</a></li>
         </ul>
     </nav>
    `;
    

    navContainer.innerHTML = navMarkup
    document.querySelector('#content').append(navContainer)
}


App()




document.querySelector('#content').append(Home());
document.querySelector('#content').append(Contact());

// here's where we listen
document.querySelectorAll('.nav-links li').forEach((link)=> {
    link.addEventListener('click', ()=> {
        if(link.innerText == 'Contact'){
            document.querySelector('.home').classList.add('hide');
            document.querySelector('.home').classList.remove('display');
            document.querySelector('.contact').classList.remove('hide');
            document.querySelector('.home').classList.add('display');
        }
        else if(link.innerText == 'Home'){
            document.querySelector('.home').classList.add('display');
            document.querySelector('.home').classList.remove('hide');
            document.querySelector('.contact').classList.remove('hide');
            document.querySelector('.home').classList.add('display');
        }
        else {
            document.querySelector('.home').classList.add('display');
            document.querySelector('.home').classList.remove('hide');
            document.querySelector('.contact').classList.remove('hide');
            document.querySelector('.home').classList.add('display');
        }
    })
});

// document.querySelector('#content').append(Nav())

if(document.querySelector('.home').contains('display') === true){
    document.querySelector('#content').append(Home());
}
else {
    document.querySelector('#content').append(Contact());
}




export default App;
