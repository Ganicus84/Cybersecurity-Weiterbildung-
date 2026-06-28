//====================================
//
// script.js
//
//====================================

const scrollButton=document.querySelector(".scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

scrollButton.style.opacity="1";
scrollButton.style.pointerEvents="auto";

}else{

scrollButton.style.opacity="0";
scrollButton.style.pointerEvents="none";

}

});

scrollButton.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

//====================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

},{

threshold:.15

});

document.querySelectorAll(

".fact-card,.info-card,.cert-card,.benefit,.timeline-item,.road-item,.comparison-card,.story"

).forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

card.style.transition="1s";

observer.observe(card);

});

//====================================

// Aktiver Menüpunkt

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

//====================================

// Aktuelles Jahr (optional)

const year=document.querySelector("#year");

if(year){

year.innerText=new Date().getFullYear();

}