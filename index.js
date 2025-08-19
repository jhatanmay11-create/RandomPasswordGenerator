function generatePassword(length, uppercase, lowercase, symbols){
    const lowercasechar = "abcdefghijklmnopqrstuvwxyz";
    const uppercasechar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberchar = "0123456789";
    const symbols = "`[]-=?";

    let allowedchars = "";
    let password = "";
    
}




const length = document.getElementById("num");
const uppercase = document.getElementById("uppercase").checked;
const lowercase = document.getElementById("lowerCase").checked;
const symbols   = document.getElementById("symbols").checked;


const password = generatePassword(length, uppercase, lowercase, symbols);
document.getElementById("password").textContent = password;