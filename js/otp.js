function generateOTP(){
    // Fixed the typo here
    const TXTOTP = document.getElementById("txtotp"); 
    
    // Fixed the math to strictly generate a 6-digit number
    const RND = Math.floor(100000 + Math.random() * 900000); 
    
    TXTOTP.value = RND;
}

const BTN = document.getElementById("btnGenerateOtp");
BTN.addEventListener("click", generateOTP);