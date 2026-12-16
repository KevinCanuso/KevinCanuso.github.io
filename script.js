/* Builds the CIS 498 portfolio cards from PORTFOLIO (portfolio-data.js). */

(function () {
  "use strict";

  var grid = document.getElementById("portfolio-grid");
  if (!grid || typeof PORTFOLIO === "undefined") {
    return;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function buildImage(item) {
    if (!item.image) {
      return null;
    }
    if (!item.imageAlt) {
      console.warn("Missing imageAlt for card: " + item.id);
    }
    var img = document.createElement("img");
    img.className = "card-image";
    img.src = "images/" + item.image;
    img.alt = item.imageAlt || "";
    img.loading = "lazy";
    // If the file is missing, remove the image rather than show a broken icon.
    img.addEventListener("error", function () {
      img.remove();
    });
    return img;
  }

  function buildArtifactLink(item) {
    if (!item.link) {
      return null;
    }
    var a = el("a", "button", "View artifact");
    a.href = item.link;
    a.setAttribute("aria-label", "View artifact: " + item.title);
    if (/^https?:\/\//i.test(item.link)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function buildHowMadeLink(item) {
    if (!item.howMadeLink) {
      return null;
    }
    var a = el("a", "button button-outline", "How this was made");
    a.href = item.howMadeLink;
    a.setAttribute("aria-label", "How this was made: " + item.title);
    if (/^https?:\/\//i.test(item.howMadeLink)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function buildCard(item) {
    var card = el("article", "card");
    card.id = "card-" + item.id;

    var image = buildImage(item);
    if (image) card.appendChild(image);

    var body = el("div", "card-body");
    body.appendChild(el("h3", "card-title", item.title));

    if (item.date) {
      body.appendChild(el("p", "card-meta", "Date: " + item.date));
    }

    body.appendChild(el("p", "card-summary", item.summary));

    if (item.tools) {
      var tools = el("p", "card-tools");
      tools.appendChild(el("strong", "", "Tools: "));
      tools.appendChild(document.createTextNode(item.tools));
      body.appendChild(tools);
    }

    var links = el("div", "card-links");
    var artifactLink = buildArtifactLink(item);
    if (artifactLink) links.appendChild(artifactLink);
    var howMade = buildHowMadeLink(item);
    if (howMade) links.appendChild(howMade);
    body.appendChild(links);

    card.appendChild(body);
    return card;
  }

  grid.textContent = "";
  PORTFOLIO.forEach(function (item) {
    grid.appendChild(buildCard(item));
  });
})();
