// function pow(x,n){
//     if(n == 1 || n == 0 || String(n).length == 0)
//     {
//         return x;
//     }
//     else {
//         return x * pow(x,n-1)
//     }
// }

// alert(pow(3,''))


//sumrange

// function sumRange(n)
// {
//     res = 0
//     if(n == 1)
//     {
//         return 1
//     }
//     else {
//         return n + sumRange(n - 1)
//     }
// }

// alert(sumRange(3))



// function power(x,n){
//     if(n <= 1){
//         return x
//     }
//     else {
//         return x* power(x,n-1)
//     }
// }

// alert(power(3,3))



// all

var allAreLessThanSeven = all([1,2,9], function(num){
	return num < 9;
});

console.log(allAreLessThanSeven); // false

function all(array, callback){
	var copy = copy || array.slice(); // shallow copies array

	if(copy.length === 0) return true;

	if(callback(copy[0])){
		copy.shift(); // remove first element from array
		return all(copy, callback);
	} else {
		return false;
	}
}