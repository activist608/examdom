const titre = document.getElementById("#titre");
const url = document.querySelector("#url").value;
const description = document.getElementById("#description");
const favoriform = document.querySelector("#favori-form");

favoriform.addEventListener("submit", async (e) => {
  e.preventDefault();

  const response = await fetch("http://10.69.4.8:8100/bookmarks");
  const data = await response.json();

  if (response.ok) {
    console.log(response);
  }
});
