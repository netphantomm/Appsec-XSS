const username = document.getElementById("username");
const submit = document.getElementById("submit");
const result = document.getElementById("result");

submit.addEventListener("click", function() {

    const name = username.value.trim();

    if (name === "") {
        result.textContent = "Введите имя!";
        return;
    }

    result.textContent = "Привет, " + name + "!";

});