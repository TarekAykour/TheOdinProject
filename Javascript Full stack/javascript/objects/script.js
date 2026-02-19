// const book = {
//     title: "Answers to big questions", 
//     writer: "Stephen Hawking",
//     release: "01-07-2018",
//     "print": function (){
//         console.log(this.title,this.writer,this.release)
//     }
// }


// book.print()



function Book(title, writer, release)
{
    this.title = title
    this.writer = writer
    this.release = release

    this.info = function() {
       return `{\n${title},\n${writer},\n${release}\n}`
    }
}



const alMuqaddimah = new Book('al-muqaddimah','Ibn-Khaldun','1375')
const sombra = new Book('sombra del viento','Pedro Garcia','2018')

console.log(alMuqaddimah.info())
console.log(sombra.info())