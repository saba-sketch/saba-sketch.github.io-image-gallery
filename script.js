
const galleryItems =
    document.querySelectorAll(".gallery-item");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxCategory =
    document.getElementById("lightboxCategory");

const lightboxPrice =
    document.getElementById("lightboxPrice");

const closeBtn =
    document.getElementById("closeBtn");

const prevBtn =
    document.getElementById("prevBtn");

const nextBtn =
    document.getElementById("nextBtn");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");


let currentIndex = 0;



let visibleItems =
    Array.from(galleryItems);



galleryItems.forEach((item) => {

    item.addEventListener("click", (event) => {

        // Don't open lightbox when heart is clicked

        if (
            event.target.classList.contains("heart")
        ) {
            return;
        }


        visibleItems =
            Array.from(galleryItems)
            .filter(item =>
                item.style.display !== "none"
            );


        currentIndex =
            visibleItems.indexOf(item);


        showImage(currentIndex);


        lightbox.classList.add("show");


        document.body.style.overflow =
            "hidden";

    });

});



function showImage(index) {

    if (
        visibleItems.length === 0
    ) {
        return;
    }


    const item =
        visibleItems[index];


    const image =
        item.querySelector("img");


    const category =
        item.querySelector(".product-info span");


    const title =
        item.dataset.name;


    const price =
        item.dataset.price;


    lightboxImage.src =
        image.src;


    lightboxImage.alt =
        image.alt;


    lightboxTitle.textContent =
        title;


    lightboxCategory.textContent =
        category.textContent;


    lightboxPrice.textContent =
        price;

}



nextBtn.addEventListener(
    "click",
    () => {

        currentIndex++;


        if (
            currentIndex >=
            visibleItems.length
        ) {

            currentIndex = 0;

        }


        showImage(currentIndex);

    }
);



prevBtn.addEventListener(
    "click",
    () => {

        currentIndex--;


        if (
            currentIndex < 0
        ) {

            currentIndex =
                visibleItems.length - 1;

        }


        showImage(currentIndex);

    }
);


closeBtn.addEventListener(
    "click",
    closeLightbox
);


lightbox.addEventListener(
    "click",
    (event) => {

        if (
            event.target === lightbox
        ) {

            closeLightbox();

        }

    }
);


function closeLightbox() {

    lightbox.classList.remove(
        "show"
    );


    document.body.style.overflow =
        "auto";

}



document.addEventListener(
    "keydown",
    (event) => {

        if (
            !lightbox.classList.contains(
                "show"
            )
        ) {
            return;
        }


        if (
            event.key === "ArrowRight"
        ) {

            nextBtn.click();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            prevBtn.click();

        }


        if (
            event.key === "Escape"
        ) {

            closeLightbox();

        }

    }
);



let currentFilter = "all";


filterButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                filterButtons.forEach(
                    (btn) => {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                currentFilter =
                    button.dataset.filter;


                applyFilters();

            }
        );

    }
);


searchInput.addEventListener(
    "input",
    () => {

        applyFilters();

    }
);


function applyFilters() {

    const searchTerm =
        searchInput.value
        .toLowerCase()
        .trim();


    let foundItems = 0;


    galleryItems.forEach(
        (item) => {

            const matchesCategory =
                currentFilter === "all" ||
                item.classList.contains(
                    currentFilter
                );


            const productName =
                item.dataset.name
                .toLowerCase();


            const matchesSearch =
                productName.includes(
                    searchTerm
                );


            if (
                matchesCategory &&
                matchesSearch
            ) {

                item.style.display =
                    "block";

                foundItems++;

            } else {

                item.style.display =
                    "none";

            }

        }
    );



    if (foundItems === 0) {

        noResults.classList.add(
            "show"
        );

    } else {

        noResults.classList.remove(
            "show"
        );

    }


    visibleItems =
        Array.from(galleryItems)
        .filter(
            item =>
                item.style.display !== "none"
        );

}


const heartButtons =
    document.querySelectorAll(
        ".heart"
    );


heartButtons.forEach(
    (heart) => {

        heart.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();


                heart.classList.toggle(
                    "liked"
                );


                if (
                    heart.classList.contains(
                        "liked"
                    )
                ) {

                    heart.textContent =
                        "♥";

                } else {

                    heart.textContent =
                        "♡";

                }

            }
        );

    }
);