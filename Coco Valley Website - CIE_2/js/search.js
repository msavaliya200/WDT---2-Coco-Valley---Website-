// search.js - search bar for Coco Valley (home, collection and gift pages)

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchInfo = document.getElementById("searchInfo");   // message under the search (only on product pages)

// product cards on this page (collection page or gift page)
const productCards = document.querySelectorAll(".items article, .gift-grid article");

// make a word simple: lowercase, and remove the last "s" (cakes -> cake, bowls -> bowl)
function simpleWord(word) {
    word = word.toLowerCase();
    if (word.length > 3 && word.charAt(word.length - 1) === "s") {
        word = word.slice(0, -1);
    }
    return word;
}

// does this word (or "gift" words) mean the gift page?
function isGiftSearch(text) {
    return text.toLowerCase().indexOf("gift") !== -1;
}

// ---------- HOME PAGE: no products here, so open the right page with the search text ----------
if (searchForm && productCards.length === 0) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const text = searchInput.value.trim();
        if (text === "") {
            alert("Please type something to search.");
            return;
        }
        if (isGiftSearch(text)) {
            window.location.href = "gift.html?q=" + encodeURIComponent(text);
        } else {
            window.location.href = "collection.html?q=" + encodeURIComponent(text);
        }
    });
}

// ---------- PRODUCT PAGES: filter the cards ----------
if (searchForm && productCards.length > 0) {

    // remember the first order of the cards so we can bring it back
    const parentBox = productCards[0].parentElement;
    const originalOrder = [];
    for (let i = 0; i < productCards.length; i++) {
        originalOrder.push(productCards[i]);
    }

    function runSearch() {
        const text = searchInput.value.trim();

        // nothing typed -> show everything in the normal order
        if (text === "") {
            for (let i = 0; i < originalOrder.length; i++) {
                originalOrder[i].classList.remove("not-match");
                parentBox.appendChild(originalOrder[i]);
            }
            searchInfo.innerHTML = "";
            return;
        }

        const words = text.split(" ");
        const matched = [];
        const others = [];

        for (let i = 0; i < originalOrder.length; i++) {
            const card = originalOrder[i];
            const title = card.querySelector("h2").textContent;
            const cardText = (title + " " + card.dataset.tags).toLowerCase();

            // card matches only if every typed word is found in it
            let allFound = true;
            for (let j = 0; j < words.length; j++) {
                if (words[j] !== "" && cardText.indexOf(simpleWord(words[j])) === -1) {
                    allFound = false;
                }
            }

            if (allFound) {
                matched.push(card);
            } else {
                others.push(card);
            }
        }

        // matching products first, the rest below them (faded)
        for (let i = 0; i < matched.length; i++) {
            matched[i].classList.remove("not-match");
            parentBox.appendChild(matched[i]);
        }
        for (let i = 0; i < others.length; i++) {
            others[i].classList.add("not-match");
            parentBox.appendChild(others[i]);
        }

        // message for the user
        if (matched.length > 0) {
            searchInfo.innerHTML = matched.length + " result(s) for \"" + text + "\"";
            if (isGiftSearch(text) && !window.location.pathname.endsWith("gift.html")) {
                searchInfo.innerHTML += " &nbsp;|&nbsp; <a href='gift.html'>See all gifts →</a>";
            }
        } else {
            searchInfo.innerHTML = "No product found for \"" + text + "\". Try cake bowls, chocolates, brownie cakes or gifting. " +
                "<a href='collection.html'>Our Collection</a> | <a href='gift.html'>Gifts</a>";
        }
    }

    // search while typing
    searchInput.addEventListener("input", runSearch);

    // search when the button / Enter is pressed
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        runSearch();
    });

    // if we came from the home page search (collection.html?q=cake bowls)
    const params = new URLSearchParams(window.location.search);
    const startText = params.get("q");
    if (startText) {
        searchInput.value = startText;
        runSearch();
    }
}
