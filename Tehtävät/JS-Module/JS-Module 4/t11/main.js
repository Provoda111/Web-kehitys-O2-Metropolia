const targetSection = document.getElementById("target");
const dialog = document.querySelector("dialog");
const dialogImage = dialog.querySelector("img");
const closeDialog = dialog.querySelector("span");

// Lisää sulkemismerkki, jotta käyttäjä näkee mistä modaalin saa kiinni
closeDialog.textContent = "✕";
closeDialog.style.cursor = "pointer";

// Esimerkkitaulukko: jokaisella kohteella on medium- ja large-kuva
const picArray = [
    {
        title: "title_from_picArray",
        medium: "medium_image_from_picArray",
        large: "large_image_from_picArray",
        caption: "caption_from_picArray",
        description: "description_from_picArray."
    },
    {
        title: "title_from_picArray",
        medium: "medium_image_from_picArray",
        large: "large_image_from_picArray",
        caption: "caption_from_picArray",
        description: "description_from_picArray."
    },
    {
        title: "title_from_picArray",
        medium: "medium_image_from_picArray",
        large: "large_image_from_picArray",
        caption: "caption_from_picArray",
        description: "description_from_picArray."
    }
];

// Sulje modaali-ikkuna, kun <span>-elementtiä napsautetaan
closeDialog.addEventListener("click", () => {
    dialog.close();
});

/**
 * Creates an article inside a section with an ID "target"
 * @param {number} articleQuantity variable sets up, how much articles to create
 * @param {HTMLElement} targetElement element where articles are appended
 */
function createArticle(articleQuantity, targetElement) {
    for (let i = 0; i < articleQuantity; i++) {
        const item = picArray[i % picArray.length];

        // Creates the main element of article with class name "card"
        const mainArticle = document.createElement("article");
        mainArticle.className = "card";
        targetElement.appendChild(mainArticle);

        // Creates a header for an article
        const title = document.createElement("h2");
        title.innerText = item.title;
        mainArticle.appendChild(title);

        // Creates a figure for an article
        const figure = document.createElement("figure");
        mainArticle.appendChild(figure);

        // Creates an image with medium source and alt
        const article_image = document.createElement("img");
        article_image.src = item.medium;
        article_image.alt = item.title;
        figure.appendChild(article_image);

        // Creates a figure caption for an article
        const article_fig_caption = document.createElement("figcaption");
        article_fig_caption.innerText = item.caption;
        figure.appendChild(article_fig_caption);

        // Creates a description for an article
        const article_description = document.createElement("p");
        article_description.innerText = item.description;
        mainArticle.appendChild(article_description);

        // Avaa suuri kuva modaali-ikkunaan, kun <article>-elementtiä napsautetaan
        mainArticle.addEventListener("click", () => {
            dialogImage.src = item.large;
            dialogImage.alt = item.title;
            dialog.showModal();
        });
    }
}

createArticle(3, targetSection);