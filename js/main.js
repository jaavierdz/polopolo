const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});

const cookies = document.getElementById("cookies");
const accept = document.getElementById("acceptCookies");

if (!localStorage.getItem("cookiesAccepted")) {
  cookies.style.display = "block";
}

accept.addEventListener("click", () => {
  localStorage.setItem("cookiesAccepted", "true");
  cookies.style.display = "none";
});
