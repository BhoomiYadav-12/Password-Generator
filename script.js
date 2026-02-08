document.getElementById("passwordForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent form submission

    let length = parseInt(document.getElementById("length").value);
    let useUpper = document.getElementById("upper").checked;
    let useDigits = document.getElementById("digits").checked;
    let useSymbols = document.getElementById("symbols").checked;

    let characters = "abcdefghijklmnopqrstuvwxyz";
    if (useUpper) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useDigits) characters += "0123456789";
    if (useSymbols) characters += "!@#$%^&*()_+[]{}|;:,.<>?";

    let password = "";
    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    document.getElementById("result").textContent = password;
});
