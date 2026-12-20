# Ex.06 Design of a Standard Calculator
## Date:05.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html
<html>
<head>
    <title>Calculator</title>
    <link rel="stylesheet" href="cal.css">
</head>
<body>

    <center>
        <h1>CALCULATOR</h1>
        <h2>MADUVANTHI M (26004344)</h2>
    </center>

    <div class="container">

        <input type="text" id="display" readonly>

        <div class="parent">
            <button class='clear' onclick="Clear()">C</button>
            <button onclick="Delete()">DEL</button>
            <button onclick="Append('/')">/</button>
            <button onclick="Append('*')">X</button>
        </div>

        <div class="parent">
            <button onclick="Append('7')">7</button>
            <button onclick="Append('8')">8</button>
            <button onclick="Append('9')">9</button>
            <button onclick="Append('-')">-</button>
        </div>

        <div class="parent">
            <button onclick="Append('4')">4</button>
            <button onclick="Append('5')">5</button>
            <button onclick="Append('6')">6</button>
            <button onclick="Append('+')">+</button>
        </div>

        <div class="parent">
            <button onclick="Append('1')">1</button>
            <button onclick="Append('2')">2</button>
            <button onclick="Append('3')">3</button>
            <button onclick="Append('.')">.</button>
        </div>

        <div class="parent">
            <button onclick="Append('0')">0</button>
            <button class="equal" onclick="Result()">=</button>
        </div>

    </div>

    <script src="cal.js"></script>

</body>
</html>

cal.css

body {
    background-color: lightblue;
    font-family: Arial;
}

h1 {
    color: darkblue;
}



.container {
    width: 260px;
    margin: 40px auto;
    padding: 20px;
    background-color: white;
    border: 2px solid black;
    border-radius: 12px;
}

#display {
    width: 95%;
    height: 45px;
    margin-bottom: 15px;
    font-size: 22px;
    text-align: right;
    border: 2px solid gray;
    border-radius: 5px;
}

.parent {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
}

button {
    width: 60px;
    height: 45px;
    font-size: 18px;
    cursor: pointer;
    background-color: lightgray;
    border: 1px solid black;
    border-radius: 5px;
}

button:hover {
    background-color: skyblue;
}

.equal {
    width: 100%;
    background-color: lightgreen;
}

.clear {
    background-color: lightcoral;
}

cal.js
function Append(x) {
    document.getElementById("display").value += x;
}

function Clear() {
    document.getElementById("display").value = "";
}

function Delete() {
    var x = document.getElementById("display").value;
    document.getElementById("display").value = x.slice(0, -1);
}

function Result() {
    var x = document.getElementById("display").value;

    try {
        if (x == "" || !/^[0-9+\-*/. ]+$/.test(x)) {
            throw "Invalid";
        }

        var answer = eval(x);

        if (!isFinite(answer)) {
            throw "Error";
        }

        document.getElementById("display").value = answer;
    }
    catch {
        document.getElementById("display").value = "Error";
    }
}

```
## OUTPUT:
![alt text](<Screenshot 2026-12-20 184337.png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
