const galleryItems = document.querySelectorAll(".gallery-item");

const lightBox = document.querySelector(".lightbox");

const lightboxImage = document.getElementById("lightbox-image");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.src.replace("-thumbnail", "");
    lightBox.style.display = "flex";
  });
});

lightBox.addEventListener("click", () => {
  lightBox.style.display = "none";
});
