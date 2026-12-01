const students = [
    { id: 1, name: "Alice", age: 22, grade: "A", enrolled: true },
    { id: 2, name: "Bob", age: 24, grade: "B", enrolled: false },
    { id: 3, name: "Charlie", age: 21, grade: "A", enrolled: true },
    { id: 4, name: "David", age: 23, grade: "C", enrolled: true },
    { id: 5, name: "Eva", age: 25, grade: "B", enrolled: false }
];

// Questions:

//1.Print all student names.
students.forEach(a=>console.log(a['name']))
console.log('-----------------------------');
// 2.Print all students who are currently enrolled.
students.filter(a=>a['enrolled']==true).forEach(b=>console.log(`ID: ${b['id']}\nName:${b['name']}\nAge: ${b['age']}\nGrade: ${b['grade']}\nEnrolled: ${b['enrolled']}`))

console.log('-----------------------------');

// 3.Find the grade of the student with the name "David".
console.log(`Grade of David:${students.find(a=>a['name']=='David')['grade']}`)

console.log('-----------------------------');
// 4.Create a function to add a new student to the list.
function checkId(id){
    return students.some(d=>d.id== id)
}
console.log(checkId(8));

function addNew(id,name,age,grade,enrollstatus){
    if(checkId(id)){
        console.log('ID already exists..!');
    }else{
        students.push({id:id,name:name,age:age,grade:grade,enrolled:enrollstatus});
        console.log('Data Added');
        
    }
}
addNew(1,"Raj",'A',true)
addNew(7,"Rajeev",'A',true)
console.log('-----------------------------');
// 5.Write a function to remove a student by their ID.
function deleteEntry(id){
    if(checkId(id)){
        students.splice(id)
        console.log('Data Deleted...');
        
        
    }else{
        console.log('Invalid ID...!');
        
    }
}
deleteEntry(9)
deleteEntry(7)
console.log('-----------------------------');
// 6.Write a function to update the enrollment status of a student.
function updateE(id,Estatus){
    students.find(a=>a['id']==id).enrolled = Estatus
    console.log(`Enrollment status of ID:${id} to ${Estatus} success...`);
    
}
updateE(1,false)
console.log('-----------------------------');
// 7.List all students whose grade is "A".
students.filter(a=>a['grade']=='A').forEach(d=>console.log(`Name:${d['name']}, Grade: ${d['grade']}`))

console.log('-----------------------------');
// 8.Calculate the average age of all enrolled students.
let enrolled = students.filter(a=>a['enrolled']==true);
let age_sum = enrolled.reduce((a,b)=>a+b['age'],0)
console.log(`Average of Age of Enrolled: ${age_sum/enrolled.length}`);
