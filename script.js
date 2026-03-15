// Nom qui change de police
const name = document.getElementById("name");
const fonts = ["Poppins","Orbitron","Playfair Display"];
let index = 0;
setInterval(()=>{
    name.style.fontFamily = fonts[index];
    index = (index+1)%fonts.length;
},5000);

// Fade-in sections au scroll
const faders = document.querySelectorAll(".fade-in");
window.addEventListener("scroll",()=>{
    faders.forEach(f => {
        const top = f.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if(top < windowHeight - 100){
            f.style.opacity = 1;
            f.style.transform = "translateY(0)";
        }
    });
});
