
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
