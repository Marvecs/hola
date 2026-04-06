const localidades = [
  { nombre: "Puerto Varas", temp: 12, estado: "Nublado", icon: "cloud.png" },
  { nombre: "Osorno", temp: 10, estado: "Lluvia", icon: "rain.png" },
  { nombre: "Frutillar", temp: 11, estado: "Parcial", icon: "sun.png" },
  { nombre: "Castro", temp: 9, estado: "Lluvia", icon: "rain.png" },
  { nombre: "Ancud", temp: 8, estado: "Tormenta", icon: "storm.png" },
  { nombre: "Puerto Montt", temp: 11, estado: "Nublado", icon: "cloud.png" },
  { nombre: "Llanquihue", temp: 13, estado: "Soleado", icon: "sun.png" },
  { nombre: "Calbuco", temp: 12, estado: "Llovizna", icon: "drizzle.png" },
  { nombre: "Chaitén", temp: 7, estado: "Nieve", icon: "snow.png" },
  { nombre: "Cochamó", temp: 10, estado: "Parcial", icon: "sun.png" }
];

const semana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

if (document.getElementById("cardsContainer")) {
  const contenedor = document.getElementById("cardsContainer");
  localidades.forEach((loc, index) => {
    const col = document.createElement('div');
    col.className = 'col';
    col.innerHTML = `
      <div class="place-card p-4 text-center d-flex flex-column h-100" onclick="verDetalle(${index})" style="cursor: pointer;">
        <img src="assets/img/${loc.icon}" class="place-card__img img-fluid mx-auto mb-3" alt="${loc.estado}">
        <h3 class="place-card__name">${loc.nombre}</h3>
        <p class="place-card__temp">${loc.temp}°C - ${loc.estado}</p>
      </div>
    `;
    contenedor.appendChild(col);
  });
}

function verDetalle(index) {
  localStorage.setItem("detalleLocalidad", JSON.stringify(localidades[index]));
  window.location.href = "detalle.html";
}

if (document.getElementById("detalle")) {
  const loc = JSON.parse(localStorage.getItem("detalleLocalidad"));
  const det = document.getElementById("detalle");
  if (loc) {
    det.innerHTML = `
      <div class="place-card p-5 mb-4 text-center">
        <img src="assets/img/${loc.icon}" class="img-fluid mb-3" style="max-height: 150px;">
        <h2 class="place-card__name display-5">${loc.nombre}</h2>
        <p class="place-card__temp lead mb-4">${loc.temp}°C - ${loc.estado}</p>
        <h4 class="text-start mb-3 text-muted border-bottom pb-2">Pronóstico semanal</h4>
        <ul class="list-group list-group-flush text-start">
          ${semana.map(dia => `
            <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent">
              <span class="fw-bold">${dia}</span>
              <span class="badge bg-success rounded-pill">${(loc.temp + (Math.random()*4 - 2)).toFixed(1)}°C</span>
            </li>`).join("")}
        </ul>
      </div>
    `;
  }
}