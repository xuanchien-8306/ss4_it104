"use strict";
const students = {
    name: "chiến",
    age: 20,
    email: "chien@gmail.com",
};
function display(Student) {
    console.log(`Tên tôi là ${students.name}, tôi ${students.age} tuổi và email của tôi là ${students.email}.`);
}
display(students);
