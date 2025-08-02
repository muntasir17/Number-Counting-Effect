let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});

let projectNUmber = document.querySelector(".projectNUmber");
let languages = document.querySelector(".languages");
let clients = document.querySelector(".clients");
let expreience = document.querySelector(".expreience");
countingEffect(100,300,70,projectNUmber);
countingEffect(0,7,1700,languages);
countingEffect(50,250,70,clients);
countingEffect(0,5,2500,expreience);
function countingEffect(startingNUmber,endingNUmber,delay,textItem){
    let interVal = setInterval(() => {
        startingNUmber++;
        textItem.innerHTML = `${startingNUmber} +`;
if(startingNUmber === endingNUmber){
    clearInterval(interVal)
}
    }, delay);
}





