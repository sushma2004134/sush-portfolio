var text = "Java Full Stack Developer";
var i = 0;

function type(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(type,100);

}else{

setTimeout(()=>{

document.getElementById("typing").innerHTML="";

i=0;

type();

},1000);


}

}

type();

// jQuery Button Click Animation

$(document).ready(function(){

$("button").click(function(){

alert("Thanks for visiting my portfolio!");

});

/* About Section Hover Animation */

$(".info-card").hover(

function(){

$(this).css({
"transform":"translateY(-10px)",
"transition":"0.4s"
});

},

function(){

$(this).css({
"transform":"translateY(0px)"
});

}

);

});
