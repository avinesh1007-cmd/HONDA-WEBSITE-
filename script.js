window.addEventListener("scroll",function(){

const nav=document.querySelector("nav");

if(window.scrollY>30){

nav.style.boxShadow="0 10px 20px rgba(0,0,0,.1)";

}else{

nav.style.boxShadow="0 5px 15px rgba(0,0,0,.08)";

}

});