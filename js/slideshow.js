//create array imgArray to store the 4 images  
 const IMGARRAY = ["img/advert1.jpg", "img/advert2.jpg", "img/advert3.jpg", "img/advert4.jpg", "img/jumbotron.jpg"];
//set an index counter to zero 
 let index=0;
 function doNext() 
{

//verify if it’s not the last image 
 if(index < 4 ){
    index++;
    document.getElementById("slideshow").src = IMGARRAY[index];
    console.log(index);
}
else {

    index=-1;
    doNext();


}   
}
//do back 

function doBack(){


 if(index > 0 ){
    index--;
    document.getElementById("slideshow").src = IMGARRAY[index];
    console.log(index);
}
else {

    index=5;
    doBack();
}
//assign the imgarray to the slideshow image 
}   
//restart the doNext() 


function jump(x){

 document.getElementById("slideshow").src = IMGARRAY[x];
}


let timer;
function start(){
    timer =setInterval(doNext,3000);
}

window.addEventListener("load" , start);


function stop(){
    clearInterval(timer);
}

const CONTAINER = document.getElementById("ss-container");
CONTAINER.addEventListener("mouseover" , stop) ;
CONTAINER.addEventListener("mouseout" , start);










