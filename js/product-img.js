"use strict";

//hämtar data från galleriet på Våra tjänster-sidan
const modal = document.getElementById("gallery-modal");
const modalImage = document.getElementById("modal-image");
const closeButton = document.getElementById("closeModalButton");
const galleryImages = document.querySelectorAll(".gallery img");

//läser in bläddra-pilarna för modulen och skapar ett bildindex
const arrowLeft = document.getElementById("arrow-left");
const arrowRight = document.getElementById("arrow-right");
let currentImageIndex = 0;

//om man klickar på ett foto i galleri
function openModal(src) {
        document.getElementById("modal-Image").src = src;
        document.getElementById("myModal").style.display = "block";
    }
function closeModal() {
        document.getElementById("myModal").style.display = "none";
    }

function changeImage (step){
    currentImageIndex += step;

    if (currentImageIndex >= galleryImages.length){
        currentImageIndex = 0; 
    }
    if (currentImageIndex < 0){
        currentImageIndex = galleryImages.length-1;
    }

    modalImage.src = galleryImages[currentImageIndex].src;
    modalImage.alt = galleryImages[currentImageIndex].alt;
} 

//loopar igenom bilderna i galleriet och lägger till en eventlyssnare
//if-sats för att alla eventlyssnare ska funka även om föregående har värde null
if (galleryImages){
    galleryImages.forEach((image, index) => {
        image.addEventListener("click", () => {
            currentImageIndex = index;
            modal.style.display = "block";
            modalImage.src = image.src;
            modalImage.alt = image.alt;
    })
    })
}

//if-sats som kollar om closeButton och modal finns på sidan, om inte körs inte koden och skapar därmed inga felmeddelanden
if (closeButton && modal){
    //detta är stängningsknappen när man har en bild förstorad i galleriet
    closeButton.addEventListener("click", () => {
    modal.style.display = "none";
    })
}

if (arrowLeft) {
    arrowLeft.addEventListener("click", () => {
        changeImage(-1);
    })
}

if (arrowRight) {
    arrowRight.addEventListener("click", () => {
        changeImage(+1);
    })
}