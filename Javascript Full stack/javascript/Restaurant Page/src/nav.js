const  Nav=() => {
   const navContainer = document.createElement('nav');

   const navMarkup = `
    <nav>
        <ul>
            <li>Home</li>
            <li>Menu</li>
            <li><a href="/contact">Contact</a></li>
        </ul>
    </nav>
   `;
   
   navContainer.innerHTML = navMarkup
   
    return navContainer;
}


export {Nav};