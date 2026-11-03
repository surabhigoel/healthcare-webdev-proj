
var form = document.querySelector("form");


form.noValidate = true;


form.addEventListener("submit", function (event) {

    
    var patientId = document.getElementById("pId").value.trim();
    var name = document.getElementById("pName").value.trim();
    var age = document.getElementById("pAge").value.trim();
    var gender = document.getElementById("pGender").value;
    var mobile = document.getElementById("pMobile").value.trim();
    var email = document.getElementById("pEmail").value.trim();
    var testDate = document.getElementById("pDate").value;
    var doctor = document.getElementById("pDoctor").value.trim();

    
    var errors = "";

    
    if (patientId === "") {
        errors += "- Patient ID is required.\n";
    }

    
    if (name === "") {
        errors += "- Patient name is required.\n";
    } else if (name.length < 3) {
        errors += "- Patient name must be at least 3 characters.\n";
    }

    
    if (age === "") {
        errors += "- Age is required.\n";
    } else if (age < 1 || age > 120) {
        errors += "- Age must be between 1 and 120.\n";
    }

    
    if (gender === "") {
        errors += "- Please select a gender.\n";
    }

    
    if (mobile === "") {
        errors += "- Mobile number is required.\n";
    } else if (mobile.length !== 10 || isNaN(mobile)) {
        errors += "- Mobile number must be exactly 10 digits.\n";
    }

   
    if (email === "") {
        errors += "- Email address is required.\n";
    } else if (!email.includes("@") || !email.includes(".")) {
        errors += "- Enter a valid email (example: name@gmail.com).\n";
    }

    
    if (testDate === "") {
        errors += "- Test date is required.\n";
    } else if (new Date(testDate) > new Date()) {
        errors += "- Test date cannot be in the future.\n";
    }

    
    if (doctor === "") {
        errors += "- Doctor name is required.\n";
    }

    
    var symptoms = document.querySelectorAll('input[name="sym[]"]:checked');
    if (symptoms.length === 0) {
        errors += "- Select at least one symptom.\n";
    }

    if (errors !== "") {
        event.preventDefault();
        alert("Please fix the following:\n\n" + errors);
    } else {
       
        event.preventDefault(); 
        alert("Registration submitted successfully!");
    }
});