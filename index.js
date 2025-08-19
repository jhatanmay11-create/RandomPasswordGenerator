function generatePassword() {
    const lowercasechar = "abcdefghijklmnopqrstuvwxyz";
    const uppercasechar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberchar = "0123456789";
    const symbolchar = "`[]-=?!@#$%^&*";

    let allowedchars = "";
    let password = "";

    const length = Number(document.getElementById("num").value);
    const uppercase = document.getElementById("uppercase").checked;
    const lowercase = document.getElementById("lowerCase").checked;
    const numbers = document.getElementById("numbers").checked;
    const symbols = document.getElementById("symbols").checked;

    if (lowercase) allowedchars += lowercasechar;
    if (uppercase) allowedchars += uppercasechar;
    if (numbers) allowedchars += numberchar;
    if (symbols) allowedchars += symbolchar;

    if (allowedchars === "") {
        document.getElementById("password").textContent = "Select at least one option!";
        return;
    }

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allowedchars.length);
        password += allowedchars[randomIndex];
    }

    document.getElementById("password").textContent = password;
}

// attach event listener to button
document.getElementById("submit").addEventListener("click", generatePassword);
