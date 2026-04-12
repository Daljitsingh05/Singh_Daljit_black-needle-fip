const container = document.getElementById("artistContainer");

if (container) {

  container.innerHTML = "Loading...";

  fetch("http://127.0.0.1:8000/api/artists")
    .then(res => res.json())
    .then(data => {

      container.innerHTML = "";

      data.forEach(a => {
        container.innerHTML += `
          <div class="artist-card">
            <img src="assets/images/${a.image}" alt="${a.name}">
            <h3>${a.name}</h3>
            <p>${a.style}</p>
          </div>
        `;
      });

    })
    .catch(err => {
      console.log("Error:", err);
      container.innerHTML = "Failed to load artists";
    });

}