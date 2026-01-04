const glass = document.getElementById("glass");
const panicBtn = document.getElementById("panicBtn");
const overlay = document.getElementById("overlay");

// 1. Klik kaca untuk membuka
glass.addEventListener("click", () => {
  glass.classList.toggle("open");
});

// 2. Klik tombol untuk memicu alert
panicBtn.addEventListener("click", () => {
  if (glass.classList.contains("open")) {
    overlay.style.display = "flex";
    // Menambahkan efek getar pada layar
    document.body.classList.add("shake");
  } else {
    alert("Buka kacanya dulu!");
  }
});
