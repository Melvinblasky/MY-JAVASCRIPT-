// single line commenting
// multy line commenting

// string method
var school = 'Gskills stacks and services limited'
console.log(school.toUpperCase());
var user = 'EBUKA'
console.log(user.toLowerCase());
console.log(school.length)
var userid = prompt('please enter your username').toLowerCase()
if(userid==='admin'){
    alert('login successful')
} else{
    alert('wrong username')
}
var pass = prompt('enter your password');
if (pass>'10'){
    alert('true')
} else {
    alert('false')
}
var pass = prompt('enter your password')
if (pass.length < 10) {
    alert('true')
} else {
    alert('false')
}