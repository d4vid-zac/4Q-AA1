/*
Purpose: Validates user information through a sign up form
Author: David Paul P. Zacal
Date: 04/19/26
*/

function validateForm() {

    document.getElementById("firstnameem").innerHTML = "";
    document.getElementById("lastnameem").innerHTML = "";
    document.getElementById("birthdateem").innerHTML = "";
    document.getElementById("sexem").innerHTML = "";
    document.getElementById("emailem").innerHTML = "";
    document.getElementById("usernameem").innerHTML = "";
    document.getElementById("passwordem").innerHTML = "";
    document.getElementById("confirmpasswordem").innerHTML = "";
    document.getElementById("AIuseem").innerHTML = "";
    document.getElementById("helpem").innerHTML = "";
    document.getElementById("useem").innerHTML = "";
    document.getElementById("msg").innerHTML = "";

    let isValid = true;

    //Personal Information

    let firstname = document.getElementById("firstname").value.trim();//Remove accidental spaces 
    if (firstname.length < 2) {//Enforce a minimum character length of 2
        document.getElementById("firstnameem").innerHTML = "First name must include at least 2 characters.";
        isValid = false;
    }

    let lastname = document.getElementById("lastname").value.trim();
    if (lastname.length < 2) {
        document.getElementById("lastnameem").innerHTML = "Last name must include at least 2 characters.";
        isValid = false;
    }

    let birthdate = document.getElementById("birthdate").value;
    if (birthdate === "") {
        document.getElementById("birthdateem").innerHTML = "Birthdate is required.";
        isValid = false;
    } else {
        let today = new Date();
        let birth = new Date(birthdate);
        let age = today.getFullYear() - birth.getFullYear();

        let m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            age--;
        }

        if (age < 13) {
            document.getElementById("birthdateem").innerHTML = "You must be at least 13 years old or older.";
            isValid = false;
        }
    }

    let sex = document.getElementsByName("sex");
    let sexSelected = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexSelected = true;
        }
    }
    if (!sexSelected) {
        document.getElementById("sexem").innerHTML = "Please select your sex.";
        isValid = false;
    }

    //Account Details

    let email = document.getElementById("email").value.trim();
    if (email === "" || !email.includes("@") || !email.includes(".")) {//Prevents formatting errors
        document.getElementById("emailem").innerHTML = "Enter a valid email address.";
        isValid = false;
    }

    let username = document.getElementById("username").value.trim();
    let pattern = /^[a-zA-Z0-9]+$/;//Only allows letters or numbers to be inputted

    if (username.length < 8 || username.length > 20) {//Enforce a minimum character of 8 and a maximum of 20
    document.getElementById("usernameem").innerHTML = "Username must be 8-20 characters.";
    isValid = false;

    } else if (!pattern.test(username)) {
    document.getElementById("usernameem").innerHTML = "Username must contain only letters and numbers.";
    isValid = false;
    }

    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passwordem").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    }

    if (!/[a-z]/.test(password)) {
        document.getElementById("passwordem").innerHTML = "Password must contain a lowercase letter.";
        isValid = false;
    }

    if (!/[A-Z]/.test(password)) {
        document.getElementById("passwordem").innerHTML = "Password must contain an uppercase letter.";
        isValid = false;
    }

    if (!/[0-9]/.test(password)) {
        document.getElementById("passwordem").innerHTML = "Password must contain a number.";
        isValid = false;
    }

    let confirmpassword = document.getElementById("confirmpassword").value;

    if (confirmpassword !== password) {
        document.getElementById("confirmpasswordem").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    //Topic Questions

    let AIuse = document.getElementById("AIuse").value;
    if (AIuse === "") {
        document.getElementById("AIuseem").innerHTML = "Please select an option.";
        isValid = false;
    }

    let help = document.getElementsByName("help");
    let helpChecked = false;
    for (let i = 0; i < help.length; i++) {
        if (help[i].checked) {
            helpChecked = true;
        }
    }
    if (!helpChecked) {
        document.getElementById("helpem").innerHTML = "Select at least one option.";
        isValid = false;
    }

    let EDuse = document.getElementsByName("EDuse");
    let usageSelected = false;
    for (let i = 0; i < EDuse.length; i++) {
        if (EDuse[i].checked) {
            usageSelected = true;
        }
    }
    if (!usageSelected) {
        document.getElementById("useem").innerHTML = "Please select how you use AI.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("msg").innerHTML = "Use AI in education wisely!";
    }

    return isValid;
}