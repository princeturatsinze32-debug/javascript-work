
// 1. CALCULATOR

function calculate(operator) {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        document.getElementById("answer").innerHTML =
            "Please enter both numbers.";
        return;
    }

    let result;

    if (operator === "+") {
        result = num1 + num2;
    }
    else if (operator === "-") {
        result = num1 - num2;
    }
    else if (operator === "*") {
        result = num1 * num2;
    }
    else if (operator === "/") {
        if (num2 === 0) {
            document.getElementById("answer").innerHTML =
                "Cannot divide by zero";
            return;
        }
        result = num1 / num2;
    }

    document.getElementById("answer").innerHTML =
        "Answer: " + result;
}


// 2. ACCOUNT REGISTRATION

function register() {

    let name = document.getElementById("username").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("registerResult").innerHTML =
            "Please complete all fields.";
        return;
    }

    document.getElementById("registerResult").innerHTML =
        "Welcome " + name + "! Registration successful.";
}


// 3. TEMPERATURE CONVERTER

function toFahrenheit() {

    let celsius = Number(
        document.getElementById("temperature").value
    );

    let result = (celsius * 9/5) + 32;

    document.getElementById("tempResult").innerHTML =
        result.toFixed(2) + " Fahrenheit";
}

function toCelsius() {

    let fahrenheit = Number(
        document.getElementById("temperature").value
    );

    let result = (fahrenheit - 32) * 5/9;

    document.getElementById("tempResult").innerHTML =
        result.toFixed(2) + " Celsius";
}


// 4. STRING METHODS

function stringExample() {

    let name = document.getElementById("myString").value;

    let result = name.trim().toUpperCase();

    document.getElementById("stringResult").innerHTML =
        "Original: " + name +
        " | Uppercase: " + result +
        " | Length: " + name.length;
}


// 5. CONDITIONAL STATEMENTS

function checkGrade() {

    let marks = Number(
        document.getElementById("marks").value
    );

    let grade;

    if (document.getElementById("marks").value === "") {
        grade = "Enter your marks";
    }
    else if (marks < 0 || marks > 100) {
        grade = "Invalid marks";
    }
    else if (marks >= 80) {
        grade = "Grade A";
    }
    else if (marks >= 70) {
        grade = "Grade B";
    }
    else if (marks >= 60) {
        grade = "Grade C";
    }
    else if (marks >= 50) {
        grade = "Grade D";
    }
    else {
        grade = "Grade E";
    }

    document.getElementById("gradeResult").innerHTML = grade;
}


// 6. FOR LOOP

function runLoop() {

    let output = "";
    let total = 0;

    for (let i = 1; i <= 10; i++) {

        output += i + " ";

        total += i;
    }

    document.getElementById("loopResult").innerHTML =
        "Numbers: " + output + "<br>Total: " + total;
}


// 7. MULTIPLICATION TABLE

function multiplication() {

    let output = "";

    for (let i = 1; i <= 10; i++) {

        output += `7 x ${i} = ${7 * i}<br>`;
    }

    document.getElementById("tableResult").innerHTML = output;
}


// 8. PALINDROME CHECKER

function checkPalindrome() {

    let word = document.getElementById("word").value.toLowerCase();

    let reversed = "";

    for (let i = word.length - 1; i >= 0; i--) {

        reversed += word[i];
    }

    if (word === "") {
        document.getElementById("palindromeResult").innerHTML =
            "Please enter a word.";
    }
    else if (word === reversed) {
        document.getElementById("palindromeResult").innerHTML =
            "This is a palindrome.";
    }
    else {
        document.getElementById("palindromeResult").innerHTML =
            "This is not a palindrome.";
    }
}
