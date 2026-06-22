let student = {
    "name" : "sofiya",
    age:20
}

let data = JSON.stringify(student);
console.log(data);
console.log(data);
console.log(typeof(data));

data = JSON.parse(data);
console.log(typeof(data));