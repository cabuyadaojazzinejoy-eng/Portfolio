/* =====================================================
   PORTFOLIO JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ============================================
       LOADER
    ============================================ */

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 1200);

    });

    /* ============================================
       TYPING EFFECT
    ============================================ */

    const typing = document.getElementById("typing");

    const words = [

        "4th Year BSIT Student",

        "Frontend Developer",

        "UI/UX Designer",

        "Future Software Engineer"

    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect(){

        const current = words[wordIndex];

        if(!deleting){

            typing.textContent = current.substring(0,charIndex++);

            if(charIndex > current.length){

                deleting = true;

                setTimeout(typeEffect,1500);

                return;

            }

        }else{

            typing.textContent = current.substring(0,charIndex--);

            if(charIndex < 0){

                deleting = false;

                wordIndex++;

                if(wordIndex >= words.length){

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeEffect,deleting ? 50 : 120);

    }

    typeEffect();

    /* ============================================
       SCROLL PROGRESS BAR
    ============================================ */

    const progress = document.getElementById("progress-bar");

    window.addEventListener("scroll",()=>{

        const totalHeight =

        document.documentElement.scrollHeight -

        document.documentElement.clientHeight;

        const progressHeight =

        (window.pageYOffset/totalHeight)*100;

        progress.style.width = progressHeight + "%";

    });

    /* ============================================
       SCROLL TO TOP
    ============================================ */

    const scrollTopBtn = document.getElementById("scrollTop");

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 400){

            scrollTopBtn.style.display="block";

        }else{

            scrollTopBtn.style.display="none";

        }

    });

    scrollTopBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

    /* ============================================
       MOBILE MENU
    ============================================ */

    const menuBtn = document.getElementById("menu-btn");

    const navLinks = document.querySelector(".nav-links");

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.toggle("fa-bars");

        icon.classList.toggle("fa-xmark");

    });

    document.querySelectorAll(".nav-links a")

    .forEach(link=>{

        link.addEventListener("click",()=>{

            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            icon.classList.add("fa-bars");

            icon.classList.remove("fa-xmark");

        });

    });

    /* ============================================
       REVEAL ANIMATION
    ============================================ */

    const reveals = document.querySelectorAll("section");

    function reveal(){

        reveals.forEach(section=>{

            const top =

            section.getBoundingClientRect().top;

            const windowHeight =

            window.innerHeight;

            if(top < windowHeight - 120){

                section.classList.add("active");

            }

        });

    }

    reveals.forEach(section=>{

        section.classList.add("reveal");

    });

    window.addEventListener("scroll",reveal);

    reveal();

});
/* =====================================================
   DARK MODE
===================================================== */

const themeToggle = document.getElementById("theme-toggle");

const body = document.body;

// Load saved theme
if(localStorage.getItem("theme") === "light"){
    body.classList.add("light-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener("click",()=>{

    body.classList.toggle("light-mode");

    if(body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

        themeToggle.innerHTML='<i class="fas fa-sun"></i>';

    }else{

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML='<i class="fas fa-moon"></i>';

    }

});

/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});

/* =====================================================
   PROJECT SEARCH
===================================================== */

const searchInput = document.getElementById("searchProjects");

if(searchInput){

    searchInput.addEventListener("keyup",()=>{

        const value = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".project-card");

        cards.forEach(card=>{

            const title = card.querySelector("h3").textContent.toLowerCase();

            if(title.includes(value)){

                card.style.display="block";

            }else{

                card.style.display="none";

            }

        });

    });

}

/* =====================================================
   PROJECT FILTERS
===================================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        const category = button.textContent.toLowerCase();

        document.querySelectorAll(".project-card").forEach(card=>{

            if(category==="all"){

                card.style.display="block";

                return;

            }

            const tech = card.querySelector(".tech").textContent.toLowerCase();

            if(tech.includes(category)){

                card.style.display="block";

            }else{

                card.style.display="none";

            }

        });

    });

});

/* =====================================================
   CERTIFICATE MODAL
===================================================== */

const modal = document.getElementById("certificateModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".certificate-card img").forEach(img=>{

    img.addEventListener("click",()=>{

        modal.style.display="flex";

        modalImg.src = img.src;

        modalImg.alt = img.alt;

    });

});

if(closeBtn){

    closeBtn.addEventListener("click",()=>{

        modal.style.display="none";

    });

}

window.addEventListener("click",(e)=>{

    if(e.target === modal){

        modal.style.display="none";

    }

});

/* =====================================================
   SMOOTH SCROLL
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* =====================================================
   CURRENT YEAR
===================================================== */

const year = document.getElementById("year");

if(year){

    year.textContent = new Date().getFullYear();

}

/* =====================================================
   END OF SCRIPT.JS
===================================================== */