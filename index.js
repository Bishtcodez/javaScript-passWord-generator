//GENERATE A RANDOM PASSWORD WITH BASIC JAVASCRIPT BY BHASKAR_BISHT
function generatePassword(
    length,includeLowercase,includeUppercase,includeNumber,includeSymbol){
    const lowercaseChars="abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars="0123456789";
    const symbolChars="!@#%^&*()_+=-";

    let allowedChars="";
    let password="";

    allowedChars+= includeLowercase ? lowercaseChars :"";
    allowedChars+= includeUppercase ? uppercaseChars :"";
    allowedChars+= includeNumber ? numberChars : "";
    allowedChars+= includeSymbol ? symbolChars :"";
    console.log(allowedChars);

    if (length<=0){
        return`(password must be of Length 1)`;

    }
    if (allowedChars.length===0){
        return`(atleast 1 set of chars need to be selected.)`;
    }
    for(let i=0; i<length ;i++){
        const randomIndex=Math.floor(Math.random()*allowedChars.length);
        password+=allowedChars[randomIndex];
    }

    return password;
}
    // manupulation of DOM 
const generateBtn = document.getElementById("generateBtn");
const genpasswordDisplay = document.getElementById("generatedPassword");
const copyBtn = document.getElementById("copyBtn");
    // generate btn working
generateBtn.addEventListener("click", function() {
    const length = parseInt(document.getElementById("length").value, 10);
    const includeLowercase = document.getElementById("lowercase").checked;
    const includeUppercase = document.getElementById("uppercase").checked;
    const includeNumber = document.getElementById("numbers").checked;      
    const includeSymbol = document.getElementById("symbols").checked;      

    // Generate the password
    const newPassword = generatePassword(length, includeLowercase, includeUppercase, includeNumber, includeSymbol);
    
    // Display it on screen
    genpasswordDisplay.textContent = newPassword;
    // clipboard
    copyBtn.style.display = "inline-block";
    copyBtn.textContent = "📋 Copy Password";
});

copyBtn.addEventListener("click", function() {
    const passwordText = genpasswordDisplay.textContent;
    
    // Prevent copying empty error messages
    if (!passwordText || passwordText.startsWith("(")) {
        return;
    }

    navigator.clipboard.writeText(passwordText)
        .then(() => {

            copyBtn.textContent = "✅ Copied!";
            
            setTimeout(() => {
                copyBtn.textContent = "📋 Copy Password";
            }, 2000);
        })
        .catch(err => {
            console.error("Failed to copy password: ", err);
        });
});