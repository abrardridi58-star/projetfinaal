// like
function toggleLike(btn) {
  btn.classList.toggle("liked");
  if (btn.classList.contains("liked")) {
    btn.textContent = '❤️';
  } else {
    btn.textContent = '♡';
  }
}
// panier
let panier = [];
function ajouterPanier(article) {
  panier.push(article);
  alert(article + " ajouté au panier !\nTotal articles : " + panier.length);
}
// page inscription
const inscForm = document.getElementById('inscription-form');
if(inscForm){
  inscForm.addEventListener('submit', function(event){
    event.preventDefault();
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;

    if(nom && email){
      alert("Inscription terminée. Bienvenue, " + nom + " !");
    } else {
      alert("Vous entrez sans inscription.");
    }
    window.location.href = "inde1.html"; // Redirection vers l'accueil
  });
  const btnAnnuler = document.getElementById('annuler');
  if(btnAnnuler){
    btnAnnuler.addEventListener('click', function(){
      window.location.href = "inde1.html";
    });
  }
}
// contact
document.addEventListener("DOMContentLoaded", function() {
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      alert("Merci pour votre message ! Nous vous répondrons bientôt.");
      this.reset();
    });
  }
});
// menu navigation
const navLinks = document.querySelectorAll('header nav a');
navLinks.forEach(link => {
  link.addEventListener('click', function() {});
});
// soldes animation
const soldesImg = document.querySelector('.soldes-img');
if(soldesImg){
  let position = 0;
  let direction = 1;
  setInterval(() => {
    position += direction;
    if(position > 20) direction = -1;
    if(position < 0) direction = 1;
    soldesImg.style.transform = `translateX(${position}px)`;
  }, 50);
}











