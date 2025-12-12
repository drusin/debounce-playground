const timeoutInput = document.getElementById('timeout');

let timeout = timeoutInput.value;

document.getElementById('apply').addEventListener('click', apply);

function apply() {
    timeout = timeoutInput.value;
}

const output = document.getElementById('output');

const input = document.getElementById('input');
input.addEventListener("input", () => {
    doOutput();
});

function doOutput() {
    output.innerHTML += Date.now() + ': ' + input.value + '<br>';
}