
let schoolName = "Al Noor School";

function studentResult() {
    
   
    let studentName = prompt("Enter Student Name");
    let total = 0;
    let pass = true;

    for(let i = 1; i <= 5; i++){
        let marks = +prompt("Enter marks for subject " + i);

        total += marks;

      
        if(marks < 40){
            pass = false;
        }
    }

    let percentage = total / 5;

    console.log("School Name: " + schoolName);
    console.log("Student Name: " + studentName);
    console.log("Total Marks: " + total);
    console.log("Percentage: " + percentage);

    if(pass && percentage >= 80){
        console.log("Grade: A");
    } else if(pass && percentage >= 70){
        console.log("Grade: B");
    } else if(pass && percentage >= 60){
        console.log("Grade: C");
    } else if(pass){
        console.log("Grade: D");
    } else {
        console.log("Status: Fail");
    }

}

studentResult();