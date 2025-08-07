interface student{
    name: string;
    age: number;
    email: string;
}

const students:student = {
    name: "chiến",
    age: 20,
    email: "chien@gmail.com",
}

function display(Student: student){
    console.log(`Tên tôi là ${students.name}, tôi ${students.age} tuổi và email của tôi là ${students.email}.`);
}

display(students);