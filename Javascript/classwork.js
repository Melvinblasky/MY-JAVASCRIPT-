var user = prompt('enter user name').toLowerCase()

if(user =='admin'){
    console.log('welcome Superuser');
}  else if (user == 'student'){
    console.log('welcome to your user area');
}  else{
    console.log('not a user')
}

console.log('ABC'.toUpperCase())