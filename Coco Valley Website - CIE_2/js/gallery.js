// gallery.js - hover background effect for gallery cards

// Select every gallery card on the page (home products, collection items, gift cards)
const galleryCards = document.querySelectorAll(".product-grid article, .items article, .gift-grid article");

// Go through each card one by one
for (let i = 0; i < galleryCards.length; i++) {
    const card = galleryCards[i];

    // Mouse comes over the card -> add the hover class (changes background color)
    card.addEventListener("mouseenter", function () {
        card.classList.add("card-hover");
    });

    // Mouse leaves the card -> remove the class (original background returns)
    card.addEventListener("mouseleave", function () {
        card.classList.remove("card-hover");
    });
}


// ---------- Gallery preview: click on a picture to see it bigger ----------

// Create the preview box once (it stays hidden until a picture is clicked)
const previewBox = document.createElement("div");
previewBox.className = "preview-box";
previewBox.innerHTML = '<span class="preview-close">&times;</span><img class="preview-img" alt="Preview">';
document.body.appendChild(previewBox);
const previewImg = previewBox.querySelector(".preview-img");

// Open the preview with the given picture link
function openPreview(src) {
    previewImg.src = src;
    previewBox.classList.add("show");
}

// Pictures of the cards use CSS background images, so we read the url from the style
const clickableImages = document.querySelectorAll(".image, .gift-image, .product-photo");
for (let i = 0; i < clickableImages.length; i++) {
    clickableImages[i].style.cursor = "zoom-in";
    clickableImages[i].addEventListener("click", function () {
        const bg = getComputedStyle(clickableImages[i]).backgroundImage;   // looks like url("....png"), maybe with a gradient
        const match = bg.match(/url\(["']?([^"')]+)["']?\)/g);
        if (match) {
            // take the last url (the gradient on top is not a picture)
            const last = match[match.length - 1];
            openPreview(last.replace(/url\(["']?/, "").replace(/["']?\)$/, ""));
        }
    });
}

// Slider pictures are normal <img> tags
const sliderImages = document.querySelectorAll(".slider img");
for (let i = 0; i < sliderImages.length; i++) {
    sliderImages[i].style.cursor = "zoom-in";
    sliderImages[i].addEventListener("click", function () {
        openPreview(sliderImages[i].src);
    });
}

// Close when the background or the X is clicked
previewBox.addEventListener("click", function () {
    previewBox.classList.remove("show");
});

// Close with Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        previewBox.classList.remove("show");
    }
});
