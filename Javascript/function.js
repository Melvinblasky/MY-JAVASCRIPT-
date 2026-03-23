// // function name(text){
// //    output
// // }
// // invoke/call

// // function add(){
// //     console.log(5+2)
// // }
// // add()

// // var yearofbirth=Number(prompt('enter year of birth'))
// // function agecal(){
// //     console.log(2026-yearofbirth)
// // }
// // agecal()
// // agecal()
// // agecal()
// // agecal()

// // function with parameter agument
// // function studentinfo(name,age,course){
// //     console.log(`${name} is ${age}years old studying ${course}`)
// // }
// // studentinfo(`john`,20,`js`)

// // function studentinfo(name,age,course){
// //     console.log(`${name} is ${age}years old studying ${course}`)
// // }
// // studentinfo(`Emma`,90,`pyntho`)

// // function studentinfo(name,age,course){
// //     console.log(`${name} is ${age}years old studying ${course}`)
// // }
// // studentinfo(`philip`,30,`Html`)

// // function staffinfo(name,role,salary){
// //     console.log(`${name} is the ${role} and earns ${salary}`)
// // }
// // staffinfo(`philip`,`ceo`,200000)

// // function user(username=`joe`,course){
// //     console.log(`${username} is studying ${course}`);
// // }
// // user('EBUKA',`JS`,);
// // user(`HTML`);

// function with return
function add(a,b){
    return a+b
}
console.log(add(5,6));

var num = add(20,17);
console.log(num-7);


// function staffinfo(name,age,role,salary){
//     return (`${name} is ${age} years old, ${role} and earns ${salary}`)
// }
// console.log(staffinfo(`Emmanuel`,40,`CEO`,30000));


//classwork
// var staff = prompt('please enter your name');
// var role = prompt('please enter your role');
// var msg = `${staff}, your salary is`

function salaryChecker(staff,role){
    if (role === `manager`){
        return `${msg}, #3,000,000`;
    }  else if(role === `director`){
        return `${msg}, #2,000,000`;
    } else if(role === `driver`){
        return `${msg}, #700,000`;
    } else{
        console.log('not a staff')
    } 
} 
console.log(salaryChecker(staff,role));

// Anonymous Function
var a = function(){

}
console.log(typeof(a))

var sum= function(a,b,c){
    return a+b+c
}
console.log(sum(5,7,2))

var sum= function(a,b,c){
    return a+b-c
}
console.log(sum(5,7,2))

// Arrow Function //l