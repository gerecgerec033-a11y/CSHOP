// =============================
// C SHOP - script.js
// =============================

// Pencarian produk
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let keyword = this.value.toLowerCase();

        cards.forEach(card => {
            let namaProduk = card.querySelector("h3").textContent.toLowerCase();

            if (namaProduk.includes(keyword)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// Animasi muncul
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "0.5s";
    observer.observe(card);
});

// Back To Top
const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.style.position = "fixed";
topButton.style.right = "20px";
topButton.style.bottom = "20px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#ffffff";
topButton.style.color = "#000";
topButton.style.fontSize = "22px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// Tombol Beli
document.querySelectorAll(".card button").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Nanti tombol ini akan diarahkan ke link afiliasi Shopee milikmu.");

});

});/* ==========================
   Slider Otomatis
========================== */

const slides=document.querySelectorAll(".slide");

let current=0;

function showSlide(){

slides.forEach(slide=>{

slide.classList.remove("active");

});

current++;

if(current>slides.length){

current=1;

}

slides[current-1].classList.add("active");

}

setInterval(showSlide,4000);

/* ==========================
   Countdown Flash Sale
========================== */

const flash=document.createElement("div");

flash.className="countdown";

flash.innerHTML=`

<div id="jam">00</div>

<div id="menit">00</div>

<div id="detik">00</div>

`;

const flashsale=document.getElementById("flashsale");

flashsale.insertBefore(flash,flashsale.children[1]);

let time=7200;

setInterval(()=>{

let h=Math.floor(time/3600);

let m=Math.floor((time%3600)/60);

let s=time%60;

document.getElementById("jam").innerHTML=h;

document.getElementById("menit").innerHTML=m;

document.getElementById("detik").innerHTML=s;

if(time>0){

time--;

}

},1000);

/* ==========================
 Badge SALE
========================== */

document.querySelectorAll(".card").forEach(card=>{

const badge=document.createElement("div");

badge.className="badge";

badge.innerHTML="SALE";

card.style.position="relative";

card.appendChild(badge);

});