const url = "https://ghibliapi.vercel.app/films";

let peliculas = [];
let favoritas = JSON.parse(localStorage.getItem("favoritas")) || [];

fetch(url)
    .then(res => res.json())
    .then(data => {
        peliculas = data;
        mostrarPeliculas(peliculas);
        mostrarFavoritas();
    })
    .catch(error => console.log(error));

function mostrarPeliculas(lista) {
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    lista.forEach(pelicula => {
        contenedor.innerHTML += `
            <div class="card">
                <img src="${pelicula.image}" alt="${pelicula.title}">
                <div class="card-body">
                    <div class="card-title">${pelicula.title}</div>
                    <p><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.release_date}</p>
                    <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>
                    <button onclick='añadirFavorita(${JSON.stringify(pelicula)})'>
                         Añadir
                    </button>
                </div>
            </div>
        `;
    });
}

function añadirFavorita(pelicula) {
    const existe = favoritas.find(p => p.id === pelicula.id);

    if (!existe) {
        favoritas.push(pelicula);
        localStorage.setItem("favoritas", JSON.stringify(favoritas));
        mostrarFavoritas();
    }
}

function mostrarFavoritas() {
    const contenedor = document.getElementById("favoritas");
    contenedor.innerHTML = "";

    favoritas.forEach(pelicula => {
        contenedor.innerHTML += `
            <div class="card">
                <img src="${pelicula.image}" alt="${pelicula.title}">
                <div class="card-body">
                    <div class="card-title">${pelicula.title}</div>
                    <p><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.release_date}</p>
                    <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>
                    <button onclick='eliminarFavorita("${pelicula.id}")'>
                         Eliminar
                    </button>
                </div>
            </div>
        `;
    });
}

function eliminarFavorita(id) {
    favoritas = favoritas.filter(p => p.id !== id);
    localStorage.setItem("favoritas", JSON.stringify(favoritas));
    mostrarFavoritas();
}

document.getElementById("buscador").addEventListener("input", function() {
    const texto = this.value.toLowerCase();

    const filtradas = peliculas.filter(pelicula =>
        pelicula.title.toLowerCase().includes(texto)
    );

    mostrarPeliculas(filtradas);
});