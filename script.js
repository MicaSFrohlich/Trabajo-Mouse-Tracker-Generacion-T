const body = document.querySelector("body");
const img = document.querySelector(".raton");

let mouse = false;

//aca detecta si está presionado
body.addEventListener("mousedown", () => {
  mouse = true;
});

//y aca detecta si lo suelta
body.addEventListener("mouseup", () => {
  mouse = false;
});

body.addEventListener("mousemove", (movimiento) => {
  if (mouse) {
    img.style.top = movimiento.clientY + "px";
    img.style.left = movimiento.clientX + "px";
  }
});