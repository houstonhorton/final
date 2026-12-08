const iButton = document.querySelector('[data-numeral="I"]')

iButton.addEventListener("click", iValue)

function iValue() {
    document.getElementById("numeral-entry").value += "i";
}

const vButton = document.querySelector('[data-numeral="V"]')

vButton.addEventListener("click", vValue)

function vValue() {
    document.getElementById("numeral-entry").value += "v";
}

const xButton = document.querySelector('[data-numeral="X"]')

xButton.addEventListener("click", xValue)

function xValue() {
    document.getElementById("numeral-entry").value += "x";
}

const lButton = document.querySelector('[data-numeral="L"]')

lButton.addEventListener("click", lValue)

function lValue() {
    document.getElementById("numeral-entry").value += "l";
}

const cButton = document.querySelector('[data-numeral="C"]')

cButton.addEventListener("click", cValue)

function cValue() {
    document.getElementById("numeral-entry").value += "c";
}

const mButton = document.querySelector('[data-numeral="M"]')

mButton.addEventListener("click", mValue)

function mValue() {
    document.getElementById("numeral-entry").value += "m";
}

const dButton = document.querySelector('[data-numeral="D"]')

dButton.addEventListener("click", dValue)

function dValue() {
    document.getElementById("numeral-entry").value += "d";
}


let finalRN;

const enterButton = document.getElementById("enter-button")
enterButton.addEventListener("click", sendValue)

function sendValue() {
    let romNum = document.getElementById("numeral-entry").value;
    let number;
    let temp = [];
    console.log("romNum: " + romNum);
    for (let i = 0; i < romNum.length; i++) {
        number = getValue(romNum.charAt(i));
        temp.push(number);
    }
    number = makeNum(temp);
    
    if ((document.getElementById("area").value == "") && (number < 1000 && number > 99)) {
        document.getElementById("area").value = romNum;
        finalRN = "(" + number + ") ";
        romNum = document.getElementById("numeral-entry").value = "";
    } else if ((document.getElementById("prefix").value == "") && (number < 1000 && number > 99)) {
        document.getElementById("prefix").value = romNum;
        finalRN += number + " ";
        romNum = document.getElementById("numeral-entry").value = "";
    } else if ((document.getElementById("line").value == "") && (number < 10000 && number > 999)) {
        document.getElementById("line").value = romNum;
        finalRN += "- " + number;
        romNum = document.getElementById("numeral-entry").value = "";
    } else {
        finalRN = "";
        romNum = document.getElementById("numeral-entry").value = "";
    }
        
        
}

const submitButton = document.getElementById("submit-button")
submitButton.addEventListener("click", submitValue)

function submitValue () {
    document.getElementById("phone-output").value = finalRN;
}

const finalSubmitButton = document.getElementById("final-submit")
finalSubmitButton.addEventListener("click", finalValue)

function finalValue () {
    alert("Phone # Confirmed: " + finalRN);
}

function getValue(x) {
    let num = 0;
    if (x == "i") {
        num = 1;
    } else if (x == "v") {
        num = 5;
    } else if (x == "x") {
        num = 10;
    } else if (x == "l") {
        num = 50;
    } else if (x == "c") {
        num = 100;
    } else if (x == "d") {
        num = 500;
    } else if (x == "m") {
        num = 1000;
    }
    return num;
}

function makeNum(array) {
    
    let num = 0;
    let total = 0;
    console.log("array: " + array);
    for (let i = 0; i < array.length; i++) {
        if (array[i + 1] <= array[i] || !(array[i+1])) {
            num = array[i];
            total += num;
        } else {
            num = array[i+1]-array[i];
            total += num;
            i++;
        }
    }
    return total;
}



// second submit after confirming number is correct and have alert pop up showing number entered