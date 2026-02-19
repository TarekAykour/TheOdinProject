const Home = () => {
    const homeContainer = document.createElement('div');

    const markUp = `
        <div class='home'>
            <h1>Home page</h1>
        </div>
    `
    homeContainer.innerHTML = markUp
    return homeContainer; 
}


export{Home}