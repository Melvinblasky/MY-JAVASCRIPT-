var people = new Array()
console.log(typeof(people));

var info = []
console.log(typeof(info))

var course = [`html`,`css`,`js`];
console.log(course[2]);

var num = [10,20,50,70,300];
console.log(num[0]);

var all = [true,false,20,'john',['house','car']];
console.log(all[4][0])

// push adds it to the end
var students = ['john','emma','bright'];
students.push('peter');
console.log(students);

// unshift to the beginning
students.unshift('abraham')
console.log(students);

//remove from end
students.pop();
console.log(students);

var x = students.pop();
console.log(students);
console.log(x)

students.shift()
console.log(students)

// array properties: count items
var students = ['john','emma','bright'];
console.log(students.length);

students[1]='david'
console.log(students);

var user = {
    name:'john',
    age:20,
    course: 'javascript',
}
console.log(user[`name`]);
console.log(user.name);
console.log(user[`age`]);
console.log(user.age);

user.name ='james'
console.log(user)
delete user.course
console.log(user)