const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-image');
let currentIndex = 0;


galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentIndex = index;
        showImage();
    })
});

function showImage() {
    lightbox.style.display = 'flex';

    lightboxImg.src = galleryImages[currentIndex].src;
}
function closelightbox() {
    lightbox.style.display = 'none';
}
function changeimage(direction) {
    currentIndex = (currentIndex + direction + galleryImages.length) % galleryImages.length;
    showImage();
}
document.addEventListener('keydown', (event) => {
    if (lightbox.style.display === 'flex') {    
        if (event.key === 'ArrowRight')changeimage(1) ;
        else if (event.key === 'ArrowLeft')changeimage(-1) ;
        else if (event.key === 'Escape')closelightbox() ;           
    }
});            