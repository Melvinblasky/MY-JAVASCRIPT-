let age = prompt('enter your age');
if (age < 15) {
    console.log('ticket price is 10');
}  else if(age < 20){
    console.log('ticket price is 15');
}  else if (age < 30){
    console.log('ticket price is 20')
}  else {
    console.log('ticket price is 15')
}

var number = prompt('enter a number')
    if (number % 3==0){
        console.log('the number is even');
} else{
    console.log('the number is odd');
}
var a = 70
console.log(a%70==0)


var val1 = Number(prompt('please enter a number'));
var val2 = Number(prompt('please enter a number'));
if(val1>val2){
    console.log(`${val1} is greater than ${val2}`)
}else if(val2>val1){
    console.log(`${val2} is greater than ${val1}`)
} else{
    console.log(NaN)
}

var nums = Number(prompt('please enter a number'));
if(nums>0){
    console.log(`${nums} is a positive number`)
}else if(nums<0){
    console.log(`${nums} is a negative number`)
}  else {
    console.log(`${nums} is a zero value`)
}

var grade = prompt('enter your grade');
if (grade >= 70){
    console.log('grade is A')
} else if (grade >= 60){
    console.log(' grade is B')
} else if (grade >= 50){
    console.log(' grade is C')
} else if (grade >= 40){
    console.log(' grade is D')
} else{
    console.log('grade is not F')
}


for (let i=1; i <=100; i++){
    if (1 % 3 === 0 && i % 5 === 0){
        console.log('FCTABUJA');
   } else if (i % 3 === 0){
    console.log('FCT');
   } else if (i % 5 === 0){
    console.log('ABUJA')
   } else {
    console.log(i)
   }
}