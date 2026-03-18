// Fetch data using Promise
function fetchData() {
  return new Promise((resolve, reject) => {
    fetch('data.json')
      .then(response => response.json())
      .then(data => resolve(data))
      .catch(error => reject(error));
  });
}

// Render data to UI
function renderData(items) {
  const container = document.getElementById("content");
  container.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;

    container.appendChild(card);
  });
}

// Load data (button click)
function loadData() {
  const container = document.getElementById("content");
  container.innerHTML = "<p>Loading...</p>";

  fetchData()
    .then(data => renderData(data))
    .catch(error => {
      container.innerHTML = "<p>Error loading data</p>";
      console.error(error);
    });
}