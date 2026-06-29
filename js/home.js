const API_URL = "https://swapi.dev/api/starships/";

async function obtenerNaves() {
    const respuesta = await fetch(API_URL);
    const datos = await respuesta.json();
    mostrarNaves(datos.results);
}

function mostrarNaves(naves) {
    const grilla = document.getElementById("grilla-naves");

    naves.forEach(nave => {
        const tarjeta = `
            <div class="col-12 col-md-6 col-lg-4 mb-4">
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title">${nave.name}</h5>
                        <p class="card-text">Modelo: ${nave.model}</p>
                        <a href="detalle.html?url=${encodeURIComponent(nave.url)}" 
                           class="btn btn-dark">+ Detalles</a>
                    </div>
                </div>
            </div>
        `;
        grilla.innerHTML += tarjeta;
    });
}

obtenerNaves();