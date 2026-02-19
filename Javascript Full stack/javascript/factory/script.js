console.log(1222);


// const personFactory = (name,age) => {
//     const sayHello = () => console.log('hello!');
//     return {name, age, sayHello};
// };


// const name = "Maynard";
// const color = "red";
// const num = 32;
// const food = "rice";

// console.log(name, color, num, food);



// const factoryFunc = string => {
//     const capitalizeF = () => string.toUpperCase();
//     const printString = () => console.log(`---${capitalize()}---`);
//     return {printString}
// }


// const taco = factoryFunc('taco');
// taco.capitalizeF()
// taco.printString()



const personFactory = (name,age) => {
    const sayHello = () => console.log(`Hello ${name}!`);
    return {name, age, sayHello};
}

const jeff = personFactory('jeff')
console.log(jeff.name)
jeff.sayHello()



const counterCreator = () => {
    let count = 0;
    return () => {
      console.log(count);
      count++;
    };
  };
  
  const counter = counterCreator();
  
  counter(); // 0
  counter(); // 1
  counter(); // 2
  counter(); // 3
  counter()