// var num = 50;
// console.log(typeof(num));
// var price = 70.50;
// console.log(typeof(price))

// var age = '20'
// console.log(typeof(age));

// // typecast:changing the data type

// // var age = Number(age);
// console.log(typeof(age));
// var age = parseInt(age)
// console.log(typeof(age));

// var user = 'john'
// user = Number(user)
// console.log(user)

// var num2 = prompt('enter your number')
// console.log(typeof(num2))
// num2 = Number(num2)
// console.log(typeof(num2))

// var number = prompt('enter your number')
// console.log(typeof(num2))
// num2 = Number(num2)
// console.log(typeof(num2))

// var a = 2;
// console.log(5%2);

// var a = 2;
// console.log(a%2==0);

// var check = prompt('enter a number');
// if(check%2==0){
//     console.log(`${check} is an even number`);
// }  else {
//     console.log(`${check} is an odd number`);
// }

// var number = prompt('enter a number');
// if(number < 2 == 0){
//     console.log(`${check} is a greater number`);
// }  else {
//     console.log(`${check} is not a less number`);
// }

// var val1 = Number(prompt('please enter a number'));
// var val2 = Number(prompt('please enter a number'));
// if(val1>val2){
//     console.log(`${val1} is greater than ${val2}`)
// }else if(val2>val1){
//     console.log(`${val2} is greater than ${val1}`)
// } else{
//     console.log(NaN)
// }

// var nums = Number(prompt('please enter a number'));
// if(nums>0){
//     console.log(`${nums} is a positive number`)
// }else if(nums<0){
//     console.log(`${nums} is a negative number`)
// }  else {
//     console.log(`${nums} is a zero value`)
// }

// var grade = Number(prompt('please enter a number'));
// if (grade >= 70){
//     console.log('grade is A')
// } else if (grade >= 60){
//     console.log(' grade is B')
// } else if (grade >= 50){
//     console.log(' grade is C')
// } else if (grade >= 40){
//     console.log(' grade is D')
// } else{
//     console.log('not a grade')
// }

// var simple = Number(prompt('please enter a number'));
// if (simple >=70){
//     console.log('guess is higher')
// } else if (simple >=60){
//     console.log('guess is lower')
// } else if (simple <=50){
//     console.log('guess is correct')
// } else if(simple >=0){
//     console.log('')
// } else{
//     console.log(NaN)
// }

// var days = Number(prompt('enter a year'))
// if(days >=366){
//     console.log('leap year')
// } else{
//     console.log('not a leap year')
// }


// var price = Number(prompt('enter your discount'));
// if (price >100){
//     console.log(0.2*   `${price}`)
// } else if(price >50)
//     console.log(0.10*  `${price}`)
//   else{
//     console.log('the discount is 0')
// }

// var secretNumber = 8;
// var guess = prompt('Guess secret number')
// if (guess > secretNumber){
//     console.log('your guess is to high');
// }  else if(guess < secretNumber){
//     console.log('Your guess is to low');
// }  else{
//     console.log('Correct! you guessed the number')
// }

var y = 3.2;
console.log(Math.round(y));
console.log(Math.floor(y));
console.log(Math.ceil(y));
console.log(Math.trunc(y));

var z = 3.45;
console.log(Math.round(z));
console.log(Math.floor(z));
console.log(Math.ceil(z));
console.log(Math.trunc(z));

var n = 3.5;
console.log(Math.round(n));
console.log(Math.floor(n));
console.log(Math.ceil(n));
console.log(Math.trunc(n));

var i = 10;
var fl = Math.floor(Math.random()*i);
console.log(fl)

var n = 7;
var fe = Math.floor(Math.random()*n);
console.log(fe);