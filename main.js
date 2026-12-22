const BOOKSY = "https://booksy.com/es-es/81279_eva-suarez-barbershop-concepto-de-autor_barberia_34703_hellin";
const TELEFONO = "34614133754";
document.querySelectorAll(".reserva").forEach(a => a.href = BOOKSY);
const form = document.getElementById("form");
if (form) {
  const hoy = new Date();
  dia.min = new Date(hoy - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const fecha = dia.value.split("-").reverse().join("/");
    const texto = `Hola, soy ${nombre.value}. Quiero pedir cita para ${servicio.value} el ${fecha} a las ${hora.value}.`;
    window.open(`https://wa.me/${TELEFONO}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });
}

document.documentElement.classList.add("js");
const ojo = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visto"); ojo.unobserve(e.target); }
}), { threshold: 0.08 });
document.querySelectorAll(".ver").forEach(s => ojo.observe(s));

const menu = document.querySelector(".menu");
menu.addEventListener("click", () => {
  const abierto = menu.nextElementSibling.classList.toggle("abierto");
  menu.setAttribute("aria-expanded", abierto);
});

const visor = document.querySelector("dialog");
if (visor) {
  document.querySelectorAll(".mosaico button").forEach(boton => boton.addEventListener("click", () => {
    const foto = boton.querySelector("img");
    visor.firstElementChild.src = foto.src;
    visor.firstElementChild.alt = foto.alt;
    visor.showModal();
  }));
  visor.addEventListener("click", () => visor.close());
}
