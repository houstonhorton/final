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

const enterButton = document.getElementById("enter-button")

enterButton.addEventListener("click", sendValue)

function sendValue() {
    var romNum = document.getElementById("numeral-entry").value
    let number = 0;
    for (let i = 0; i < romNum.length; i++) {
        number = getValue(romNum.charAt(i));
    }
    document.getElementById("area").value = number;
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
}