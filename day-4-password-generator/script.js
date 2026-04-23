const button = document.getElementById("btn");
const pass = document.getElementById("pass");
const lengthSelect = document.getElementById("length");

const keys = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*+=_-?";

button.addEventListener('click', () => {
    let password = "";

    let length = parseInt(lengthSelect.value); // 👈 get selected length

    for (let i = 0; i < length; i++) {
        password += keys[Math.floor(Math.random() * keys.length)];
    }

    pass.textContent = password;
});


