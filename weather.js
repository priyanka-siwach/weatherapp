let apiKey = "fd325e95e40c93c2d479a346132c3dde";
let button = document.querySelector(".searchbtn");
let hum = document.getElementById("currhum");
let feel = document.getElementById("currfeel");
let press = document.getElementById("currpress");
let temperature = document.getElementById("temp");
let cityname = document.getElementById("cityname");
let currenttime = document.getElementById("currenttime");
let cityInputField = document.querySelector(".cityInput");
async function Weather(city) {
    try {
        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        let data = await response.json();

        temperature.innerText = data.main.temp + "°C";
        hum.innerText = data.main.humidity + "%";
        feel.innerText = data.main.feels_like + "°C";
        press.innerText = data.main.pressure + " mb";
        cityname.innerText = data.name;

    } catch (error) {
        console.log("Error:", error);
    }
}

button.addEventListener("click", () => {
    let city = cityInputField.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    Weather(city);
    cityInputField.value = "";
});

cityInputField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        let city = cityInputField.value.trim();

        if (city === "") {
            alert("Please enter a city name");
            return;
        }

        Weather(city);
        cityInputField.value = "";
    }
});

let profileImg = document.querySelector(".stats img");
let profileCard = document.getElementById("profileCard");
let profileName = document.getElementById("profileName");
let profileEmail = document.getElementById("profileEmail");
let logout = document.getElementById("logout");
let user = JSON.parse(localStorage.getItem("currentUser"));
if (user && user.name && user.email) {
    profileName.textContent = user.name;
    profileEmail.textContent = user.email;
} else {
    profileName.textContent = "";
    profileEmail.textContent = "";
}
profileImg.addEventListener("click", () => {
    profileCard.style.display =
        profileCard.style.display === "block" ? "none" : "block";
});
document.addEventListener("click", (e) => {
    if (!profileImg.contains(e.target) && !profileCard.contains(e.target)) {
        profileCard.style.display = "none";
    }
});
logout.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/index.html";
});

function updateTime() {
    let date = new Date();
    let hours = date.getHours();
    let minutes = date.getMinutes();

    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;

    currenttime.innerHTML = `${hours}:${minutes} ${ampm}`;
}














