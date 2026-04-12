const form = document.getElementById("contactForm");
const msg = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(form);

    fetch("http://127.0.0.1:8000/api/contact", {
      method: "POST",
      body: formData
    })
    .then(res => res.json())
    .then(data => {
      msg.innerText = data.message;
      form.reset();
    })
    .catch(() => {
      msg.innerText = "Error!";
    });
  });
}