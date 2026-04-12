const container = document.getElementById("galleryContainer");

if (container) {

  // loading state
  container.innerHTML = "Loading gallery...";

  fetch("http://127.0.0.1:8000/api/gallery")
    .then(res => res.json())
    .then(data => {

      container.innerHTML = "";

      data.forEach(g => {
        container.innerHTML += `
          <div class="gallery-card">
            <img src="assets/images/${g.image}" alt="Tattoo">
          </div>
        `;
      });

    })
    .catch(err => {
      console.log("Error:", err);
      container.innerHTML = "Failed to load gallery";
    });

}