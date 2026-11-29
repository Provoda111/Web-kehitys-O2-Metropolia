const targetSection = document.getElementById("target");


/**
 * Creates an article inside a section with an ID "target"
 * @param {number} articleQuantity variable sets up, how much articles to create
 * @return created article inside a section with ID "target". Article contains title, figure, article image,
 * figure caption and a article description
 */
function createArticle(articleQuantity, targetElement) {
    for (let _ = 0; _ < articleQuantity; _++) {
        // Creates the main element of article with class name "Card"
        const mainArticle = document.createElement("article");
        mainArticle.className = "card";
        targetSection.appendChild(mainArticle);

        // Creates a header for an article
        const title = document.createElement("h2");
        title.innerText = "title_from_picArray";
        mainArticle.appendChild(title);

        // Creates a figure for an article
        const figure = document.createElement("figure");
        mainArticle.appendChild(figure);

        // creates an image with source and alt (alt = if picture is not loaded, it explains with text what is
        // in picture
        const article_image = document.createElement("img");
        article_image.src = "medium_image_from_picArray";
        article_image.alt = "title_from_picArray";
        figure.appendChild(article_image);

        // Creates an figure caption for an article
        const article_fig_caption = document.createElement("figcaption");
        article_fig_caption.innerText = "caption_from_picArray";
        figure.appendChild(article_fig_caption);

        // Creates a description for an article
        const article_description = document.createElement("p");
        article_description.innerText = "description_from_picArray";
        mainArticle.appendChild(article_description);
    }
}


createArticle(3, targetSection);