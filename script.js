const pages = document.querySelectorAll(".page");

let current = 1;

function checkPin() {

const pin = document.getElementById("pinInput").value;

if(pin === "1806"){

document.getElementById("loginPage")
.classList.remove("active");

pages[1].classList.add("active");

current = 1;

document.getElementById("bgMusic").play();

}else{

document.getElementById("error")
.innerText = "Wrong PIN ❤️";

}
}

function nextSlide(){

    if(current < pages.length-1){

        pages[current].classList.remove("active");

        current++;

        pages[current].classList.add("active");

        // Ganti lagu saat slide terakhir
        if(current === 9){

            const music = document.getElementById("bgMusic");

            music.pause();

            music.src = "music/perfect.mp3";

            music.play();
        }

    }

}

function prevSlide(){

if(current > 1){

pages[current].classList.remove("active");

current--;

pages[current].classList.add("active");

}

}

const images = document.querySelectorAll(".photos img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");

images.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;

    });

});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});



function openImage(card){

    const img = card.querySelector("img");

    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
}

