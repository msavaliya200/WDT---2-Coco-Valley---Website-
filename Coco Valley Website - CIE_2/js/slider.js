// slider.js - image slider for the home page

const slider = document.getElementById("slider");

if (slider) {
    const slides = slider.querySelectorAll("img");
    const dotsBox = document.getElementById("dots");
    let current = 0;   // index of the picture that is showing now

    // make one dot for every picture
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement("span");
        dot.className = "dot";
        dot.addEventListener("click", function () {
            showSlide(i);
        });
        dotsBox.appendChild(dot);
    }
    const dots = dotsBox.querySelectorAll(".dot");

    // show one slide and hide the others
    function showSlide(n) {
        if (n >= slides.length) {
            n = 0;                      // after last -> go to first
        }
        if (n < 0) {
            n = slides.length - 1;      // before first -> go to last
        }
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active");
            dots[i].classList.remove("active-dot");
        }
        slides[n].classList.add("active");
        dots[n].classList.add("active-dot");
        current = n;
    }

    document.getElementById("nextBtn").addEventListener("click", function () {
        showSlide(current + 1);
    });
    document.getElementById("prevBtn").addEventListener("click", function () {
        showSlide(current - 1);
    });

    // change picture automatically every 4 seconds
    setInterval(function () {
        showSlide(current + 1);
    }, 4000);

    showSlide(0);
}
