// Sélection des éléments du DOM
const message = document.getElementById("message");
const changeTextBtn = document.getElementById("changeText");
const changeColorBtn = document.getElementById("changeColor");
const output = document.getElementById("output");
const nameInput = document.getElementById("nameInput");
// Événement pour le bouton "Changer le texte"
changeTextBtn.addEventListener("click", () => {
  message.textContent = "Vous avez cliqué sur ‘Changer le texte’ !";
  output.textContent = "Texte mis à jour avec succès.";
});
// Événement pour le bouton "Changer la couleur"
changeColorBtn.addEventListener("click", () => {
  const colors = ["red", "green", "blue", "orange", "purple"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  message.style.color = randomColor;
  output.textContent = `Couleur changée en ${randomColor}.`;
});
// Événement pour la saisie clavier
nameInput.addEventListener("keyup", (event) => {
  output.textContent = `Vous avez tapé : ${event.target.value}`;
});
// Événement quand la souris entre sur le paragraphe principal
message.addEventListener("mouseenter", () => {
  message.style.backgroundColor = "#fff9c4"; // jaune clair
  output.textContent = "La souris est sur le message.";
});

// Événement quand la souris quitte le paragraphe principal
message.addEventListener("mouseleave", () => {
  message.style.backgroundColor = "white";
  output.textContent = "La souris a quitté le message.";
});
// Création dynamique d'un nouveau bouton et gestion de son clic
const newBtn = document.createElement("button");
newBtn.textContent = "Ajouter un paragraphe";
document.body.appendChild(newBtn);

newBtn.addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = "Ce paragraphe a été créé dynamiquement !";
  document.body.appendChild(p);
});