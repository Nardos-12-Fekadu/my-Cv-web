// ================================
// Typing Animation
// ================================

const words = [
    "AI Technology Student",
    "Future AI Engineer",
    "Web Developer",
    "Python Programmer",
    "Machine Learning Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
    

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


// ================================
// Dark / Light Mode
// ================================

const themeBtn = document.getElementById("theme-btn");

if (themeBtn) {

    if(localStorage.getItem("theme") === "light"){
        document.body.classList.add("light");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light");

        if(document.body.classList.contains("light")){

            themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

            localStorage.setItem("theme","light");

        }else{

            themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

            localStorage.setItem("theme","dark");
        }

    });

}


// ================================
// Back To Top Button
// ================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

if(topBtn){

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}


// ================================
// Contact Form
// ================================

const form = document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Thank you! Your message has been received.");

form.reset();

});

}


// ================================
// Scroll Reveal Animation
// ================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},
{
threshold:0.2
});

sections.forEach(section=>{

observer.observe(section);

});


// ================================
// Active Navigation Link
// ================================

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop = section.offsetTop - 150;

if(scrollY >= sectionTop){

current = section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){

link.classList.add("active");

}

});

});


// ================================
// Navbar Background on Scroll
// ================================

const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

if(window.scrollY > 50){

header.style.background = "rgba(15,23,42,.95)";

header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

}else{

header.style.background = "rgba(15,23,42,.8)";

header.style.boxShadow = "none";

}

});


// ================================
// Button Hover Effect
// ================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform = "translateY(-5px) scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform = "translateY(0) scale(1)";

});

});