<<<<<<< HEAD
// Menu script start
let menu = document.querySelector("#menu-bar");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times");
  navbar.classList.toggle("active");
};
// Menu script end

// Light gallery script start
lightGallery(document.querySelector(".gallery "));
// Light gallery script end

//Loaded script start
function loader() {
  document.querySelector(".loader-container").classList.add("active");
}

function fadeOut() {
  setTimeout(loader, 1500);
}
fadeOut();
//Loaded script end
=======
function arataText() {
    document.getElementById("text").innerHTML = "Aceasta este informația afișată de JavaScript.";
}
>>>>>>> df05d38b8bc303b752a73a0a2a6bfb15d7dc2073
