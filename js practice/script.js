

const body = document.querySelector('body');


function add7(num){
    return num +7;
}


function multiply(num1, num2){
    return num1* num2;
}


function capitalize(str){
    const word = str.toLowerCase()
    // const w=word[0] = word[0].toUpperCase();
    return word.replace(word[0], word[0].toUpperCase())
}


function lastLetter(str){
    const word = str
    const last = ''
    for(let i = 0; i <= word.length; i++ ){
        if(i == word.length){
            const last =+ word[i]
        }
    }
    return last;
}


console.log(lastLetter('korro'));


body.innerText = 33+21;
body.style.color = 'red'