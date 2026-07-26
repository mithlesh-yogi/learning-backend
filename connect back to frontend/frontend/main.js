const cards = document.querySelector(".cards");

fetch("http://localhost:4000/jokes")
  .then((response) => response.json()) // Convert Response to array
  .then((data) => {
    console.log(data); // Array

    data.forEach((joke) => {
      cards.innerHTML += `
        <div class="card">
          <h3>${joke.title}</h3>
          <p>${joke.content}</p>
        </div>
      `;
    });
  })