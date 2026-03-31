[
    { "name": "firstname", "email": "first@gmail.com", "password": "123" },
    { "name": "secondname", "email": "sec@gmail.com", "password": "123" }
]

function toast(message, type = "success") {
    let modal = document.getElementById("sucess_modal");
    let text = document.getElementById("mess_saved");

    text.textContent = message;

    modal.classList.remove("success", "error");
    modal.classList.add(type);
    modal.classList.add("active");

    setTimeout(() => {
        modal.classList.remove("active");
    }, 3000);
}


document.getElementById("cross_mark").addEventListener("click", () => {
    document.getElementById("sucess_modal").classList.remove("active");
});


document.getElementById("signup-btn").addEventListener("click", function () {
    document.getElementById("signup-form").style.display = "block";
    document.getElementById("login-form").style.display = "none";

    this.style.backgroundColor = "black";
    this.style.color = "white";

    let loginBtn = document.getElementById("login-btn");
    loginBtn.style.backgroundColor = "white";
    loginBtn.style.color = "black";
});

document.getElementById("login-btn").addEventListener("click", function () {
    document.getElementById("signup-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";

    this.style.backgroundColor = "black";
    this.style.color = "white";

    let signupBtn = document.getElementById("signup-btn");
    signupBtn.style.backgroundColor = "white";
    signupBtn.style.color = "black";
});


document.getElementById("signup-form").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("user") || "[]");

    if (!Array.isArray(users)) users = [];

    if (!name || !email || !pass) {
        toast("Fill all fields", "error");
        return;
    }


    let userExists = false;

    for (let i = 0; i < users.length; i++) {
        if (users[i].name === name || users[i].email === email) {
            userExists = true;
            break;
        }
    }

    if (userExists) {
        toast("User already exists", "error");
        return;
    }

    let newUser = {
        name: name,
        email: email,
        password: pass
    };

    users.push(newUser);
    localStorage.setItem("user", JSON.stringify(users));

    toast("Account created successfully", "success");
    this.reset();
});

document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("login-name").value.trim();
    let pass = document.getElementById("login-password").value.trim();

    let users = JSON.parse(localStorage.getItem("user") || "[]");

    if (!Array.isArray(users)) users = [];

    let userFound = null;

    for (let i = 0; i < users.length; i++) {
        if (
            (users[i].name === name || users[i].email === name) &&
            users[i].password === pass
        ) {
            userFound = users[i];
            break;
        }
    }

    if (userFound) {
        toast("Login success", "success");

        localStorage.setItem("currentUser", JSON.stringify(userFound));

        setTimeout(() => {
            window.location.href = "/weather.html";
        }, 2000);
    } else {
        toast("Wrong details", "error");
    }

    this.reset();
});


document.getElementById("signup-form").addEventListener("keydown", function (e) {
    if (e.key === "enter") {
        e.preventDefault();
    }
});

document.getElementById("login-form").addEventListener("keydown", function (e) {
    if (e.key === "enter") {
        e.preventDefault();
    }
});
console.log("hello")