const API_URL = "https://restcountries.com/v3.1/name/mexico";
let paises = [];

fetch(API_URL)
    .then(res => res.json())
    .then(data => {
        paises = data;
        mostrar(paises);
    })
    .catch(err => {
        document.getElementById("resultados").innerHTML =
            "<p>Error al cargar los datos</p>";
        console.error(err);
    });

function mostrar(lista) {
    const contenedor = document.getElementById("resultados");
    contenedor.innerHTML = "";

    lista.forEach(info => {
        contenedor.innerHTML += `
            <div class="card">
                <img src="${info.flags.png}" alt="Bandera de ${info.name.official}" class="bandera">

                <ul>
                    <li><strong>Nombre Oficial:</strong> ${info.name.official}</li>
                    <li><strong>Capital:</strong> ${info.capital ? info.capital[0] : "No disponible"}</li>
                    <li><strong>Población:</strong> ${info.population.toLocaleString()}</li>
                    <li><strong>Región:</strong> ${info.region}</li>
                    <li><strong>Subregión:</strong> ${info.subregion ?? "No disponible"}</li>
                </ul>
            </div>
        `;
    });
}

function buscar() {
    const texto = document.getElementById("searchInput").value.toLowerCase();

    const filtrados = paises.filter(info =>
        info.name.official.toLowerCase().includes(texto)
    );

    mostrar(filtrados);
}

function limpiar() {
    document.getElementById("searchInput").value = "";
    mostrar(paises);
}

