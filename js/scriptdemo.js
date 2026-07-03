function displayResult(){

    console.log("line of code number 1");
    console.log("line of code number 2");
    console.log("line of code number 3");

}

function addNum(){}

function calcHypotenuse(){
    return Math.sqrt((Math.pow(16 , 2) + Math.pow(25 , 2)));
}
//let hyporesult = calcHypotenuse();
//alert(hyporesult.toFixed(2));



function maxValue(){}



function circleDiameter(){}


function convertTemp(){}


function generateRandomQuestion(){
    const QUESTIONS = [
            "what is 1+2",
            "what is 1+3",
            "what is 1+4",
    ];
    const INDEX = Math.floor(Math.random *4);
    return QUESTIONS[index];
}
