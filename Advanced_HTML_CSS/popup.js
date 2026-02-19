const btnOpen = document.querySelector('.open')
const btnClose = document.querySelector('.close')
const box = document.querySelector('.box')



btnOpen.addEventListener('click', ()=> {
    if(box.classList.contains('hidden')){
        box.classList.remove('hidden')
        box.classList.add('display')
    }
    else {
        box.classList.add('hidden')
        box.classList.remove('display')
    }
})


btnClose.addEventListener('click', ()=> {
    if(box.classList.contains('display')){
        box.classList.remove('display')
        box.classList.add('hidden')
    }
    else {
        box.classList.add('display')
        box.classList.remove('hidden')
    }
})