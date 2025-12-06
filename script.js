let savedPIN = localStorage.getItem("drivePin") || "0000";
let speedLimit = localStorage.getItem("speedLimit") || 80;

setTimeout(() => {
    document.getElementById("splashScreen").classList.add("hidden");
    document.getElementById("pinScreen").classList.remove("hidden");
}, 3000);

function checkPIN() {
    let pin = document.getElementById("pinInput").value;

    if (pin === savedPIN) {
        document.getElementById("pinScreen").classList.add("hidden");
        document.getElementById("homeScreen").classList.remove("hidden");
        startGPS();
    } else {
        document.getElementById("pinError").innerText = "Wrong PIN!";
    }
}

function openSettings() {
    homeScreen.classList.add("hidden");
    settingsScreen.classList.remove("hidden");
}

function goHome() {
    settingsScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
}

function changePIN() {
    let oldPin = document.getElementById("oldPin").value;
    let newPin = document.getElementById("newPin").value;

    if (oldPin !== savedPIN) {
        pinMsg.innerHTML = "Old PIN incorrect!";
        pinMsg.style.color = "red";
        return;
    }

    savedPIN = newPin;
    localStorage.setItem("drivePin", newPin);
    pinMsg.innerHTML = "PIN changed successfully!";
    pinMsg.style.color = "lightgreen";
}

function setLimit() {
    let sl = document.getElementById("speedLimit").value;
    localStorage.setItem("speedLimit", sl);
    speedLimit = sl;
    alert("Speed limit set!");
}

function startGPS() {
    if (navigator.geolocation) {
        navigator.geolocation.watchPosition(updateSpeed, err => {});
    }
}

function updateSpeed(position) {
    let ms = position.coords.speed || 0;
    let kmh = (ms * 3.6).toFixed(1);

    speedValue.innerText = kmh + " km/h";

    if (kmh > speedLimit) {
        speedWarn.classList.remove("hidden");
    } else {
        speedWarn.classList.add("hidden");
    }
}