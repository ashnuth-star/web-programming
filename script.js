//.1 Function Declaration
function sayHello() {
    console.log("Hello, Ashnu!");
}
sayHello(); // Calling the function

//.2 Parameters and Arguments
function greet(name) {
    console.log("Hello, " + name + "!");
}
greet("Ashnu"); // Calling the function with an argument

//.3 Return Statement
function add(a, b) {
    return a + b;
}
let result = add(5, 3);
console.log(result); 

//.4 if-else Statement
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}

//.5 switch Statement

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Another day");
}

console.log("===== STUDENT PORTAL =====");



// 1. FOR LOOP

console.log("1. For Loop");



for (let i = 0; i <= 5; i++) {

  console.log(i);

}





// 2. WHILE LOOP

console.log("2. While Loop");



let count = 0;



while (count <= 5) {

  console.log(count);

  count++;

}





// 3. CREATE ARRAY

console.log("3. Student Names");



const studentNames = ["Anna", "Ken", "Mika", "AShnu"," Nancy"];



console.log(studentNames);





// 4. ACCESS ARRAY ITEMS

console.log("4. Access Array");



console.log(studentNames[0]);

console.log(studentNames[1]);

console.log(studentNames[2]);

console.log(studentNames[3]);





// 5. ARRAY LENGTH

console.log("5. Total Students");



console.log(studentNames.length);





// 6. UPDATE ARRAY ITEM

console.log("6. Update Student");



studentNames[1] = "Rabin";



console.log(studentNames);





// 7. ADD ITEM USING PUSH

console.log("7. Add Student");



studentNames.push("Anshu");



console.log(studentNames);





// 8. REMOVE ITEM USING POP

console.log("8. Remove Student");



studentNames.pop();



console.log(studentNames);





// 9. ITERATE THROUGH ARRAY

console.log("9. Display All Students");



for (let i = 0; i < studentNames.length; i++) {

  console.log(studentNames[i]);

}





// 10. FINAL ARRAY LENGTH

console.log("10. Final Total Students");



console.log(studentNames.length);



console.log("===== END OF STUDENT PORTAL =====");





