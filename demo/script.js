console.log("JavaScript подключён!");

const username = document.getElementById("username");
const submit = document.getElementById("submit");
const result = document.getElementById("result");

console.log(username, submit, result);

submit.addEventListener("click", function() {

    console.log("Кнопка нажата!");

    const name = username.value;

    console.log(name);

    result.textContent = "Привет, " + name + "!";

});

const example = document.getElementById("example");

example.textContent = "Привет, <strong>Jaff</strong>!";