function displayErrorMsg(a,b,c,d){
        b.textContent = "invalid number";
        b.style.color = "red";
        c.src = "img/cross.gif";
        a.focus();
       return false;
       
}

function displaySuccessMsg(a,b){
        a.textContent = "";
        b.src = "img/tick.gif";
        return true;
}



function valPhone(){
    let phoneVal = document.getElementById("txtmob1").value;
    const phoneField = document.getElementById("txtmob1");
    const mobMsg = document.getElementById("mobmsg");
    const iMob = document.getElementById("imob");

    const PATTERN = /^[0-9]{8}$/;

    if (PATTERN.test(phoneVal)== false ){
        displayErrorMsg(phoneField , mobMsg ,iMob , "Invalid mobile num");
 
    }
    else{
       
        displaySuccessMsg( mobMsg ,iMob);
    }   

}

txtmob1.addEventListener("blur" ,valPhone);




function valEmail(){
    let emailVal = document.getElementById("txtemail").value;
    const emailField = document.getElementById("txtemail");
    const emailMsg = document.getElementById("emailmsg");
    const iEmail = document.getElementById("iemail");

    const PATTERN = /^[\w\._-]+@[\w\.-]+\.[a-zA-Z]{2,7}$/;

    if (PATTERN.test(emailVal)== false ){
        emailMsg.textContent = "Invalid email";
        emailMsg.style.color = "red";
        iEmail.src = "img/cross.gif";
        emailField.focus();
        return false;

    }
    else{
        emailMsg.textContent = "";
        iEmail.src = "img/tick.gif";
        return true;
        }   

}

txtemail.addEventListener("blur" ,valEmail);

function valForm(){

    if(valPhone() == false || valEmail()== false){
        return false;
    }
    else {
        return true;
    }
}

const FRM = document.getElementById("frmsignup");

FRM.addEventListener("submit" , function(){
    if (!valForm()){
        
        event.preventDefault();
    }
});
