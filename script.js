const markMissing = (image) => {
  image.classList.add("is-missing");
};

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => markMissing(image));

  if (image.complete && image.naturalWidth === 0) {
    markMissing(image);
  }
});
