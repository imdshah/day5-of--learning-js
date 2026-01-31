// Code before using Guard Clauses:
// function gradeStudent(marks) {
//     if (marks >= 90) {
//         if(marks==100){
//         console.log("The grade student obtained is O");
//         }
//         else{
//               console.log("The grade student obtained is A+");
//     }
// }
//     else if (marks >= 80) {
//         console.log("The grade student obtained is A");
//     }
//     else if (marks >= 70) {
//         console.log("The grade student obtained is B");
//     }
//     else if (marks >= 60) {
//         console.log("The grade student obtained is C");
//     }
//     else {
//         console.log("The grade student obtained is D");
//     }
// }
// gradeStudent(45);


// Code after using Guard Clauses:
function gradeStudent(marks) {
   if(marks==100) return "The grade student obtained is O";
   if(marks>=90) return "The grade student obtained is A+";
   if(marks>=80) return "The grade student obtained is A";
   if(marks>=70) return "The grade student obtained is B";
   if(marks>=60) return "The grade student obtained is C";
   return "The grade student obtained is D";
}
console.log(gradeStudent(45));