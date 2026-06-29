
const params = new URLSearchParams(window.location.search);
const urlNave = params.get("url");

async function obtenerDetalle() {
    const respuesta = await fetch(urlNave);
    const nave = await respuesta.json();
    mostrarDetalle(nave);
}

function mostrarDetalle(nave) {
    const contenedor = document.getElementById("detalle-nave");

    contenedor.innerHTML = `
        <h1 class="mb-4">${nave.name}</h1>
        <div class="row justify-content-center text-start">
            <div class="col-12 col-md-6">
                <ul class="list-group">
                    <li class="list-group-item"><strong>Modelo:</strong> ${nave.model}</li>
                    <li class="list-group-item"><strong>Fabricante:</strong> ${nave.manufacturer}</li>
                    <li class="list-group-item"><strong>Costo:</strong> ${nave.cost_in_credits} créditos</li>
                    <li class="list-group-item"><strong>Velocidad máxima:</strong> ${nave.max_atmosphering_speed} km/h</li>
                    <li class="list-group-item"><strong>Tripulación:</strong> ${nave.crew}</li>
                    <li class="list-group-item"><strong>Pasajeros:</strong> ${nave.passengers}</li>
                    <li class="list-group-item"><strong>Longitud:</strong> ${nave.length} metros</li>
                </ul>
            </div>
        </div>
    `;
}

obtenerDetalle();