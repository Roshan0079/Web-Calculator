function getValue(id) {
    return Number(document.getElementById(id).value) || 0;
}

function setResult(val) {
    document.getElementById("result").innerHTML = val;
}

function add() {
    let z = getValue("num1") + getValue("num2");
    setResult(z);
}

function sub() {
    let z = getValue("num1") - getValue("num2");
    setResult(z);
}

function multiply() {
    let z = getValue("num1") * getValue("num2");
    setResult(z);
}

function div() {
    let x = getValue("num1");
    let y = getValue("num2");
    if (y === 0) {
        setResult("Error (Div by 0)");
        return;
    }
    setResult(x / y);
}

function sqrt() {
    let x = getValue("num1");
    if (x < 0) {
        setResult("Error (Neg Sqrt)");
        return;
    }
    setResult(Math.sqrt(x).toFixed(4));
}

function mod() {
    let z = getValue("num1") % getValue("num2");
    setResult(z);
}

function xpowy() {
    let z = Math.pow(getValue("num1"), getValue("num2"));
    setResult(z);
}

function xpow2() {
    let z = Math.pow(getValue("num1"), 2);
    setResult(z);
}

function xpow3() {
    let z = Math.pow(getValue("num1"), 3);
    setResult(z);
}