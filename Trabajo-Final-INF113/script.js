function estrellas() {

    for (let i = 0; i < 30; i++) {

        let s = document.createElement("div");

        let simbolos = ["⭐", "✨", "🌸"];

        s.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)];

        s.className = "estrella";

        s.style.left = Math.random() * 100 + "%";

        s.style.top = Math.random() * 100 + "%";

        s.style.fontSize = (20 + Math.random() * 15) + "px";

        document.body.appendChild(s);

        setTimeout(() => {
            s.remove();
        }, 1200);
    }
}

function convertir() {

    let origen = parseInt(document.getElementById("origen").value);

    let numero = document.getElementById("numero").value.trim();

    let destino = parseInt(document.getElementById("destino").value);

    if (isNaN(origen) || isNaN(destino) || numero === "") {

        document.getElementById("resultado").innerHTML =
            "❌ Completa todos los campos.";

        return;
    }

    try {

        let decimal = parseInt(numero, origen);

        if (isNaN(decimal)) {
            throw new Error();
        }

        let resultado = decimal.toString(destino).toUpperCase();

        document.getElementById("resultado").innerHTML = `
            <div style="padding:15px;">
                <h2>🌸 Resultado 🌸</h2>
                <h1>${resultado}</h1>
            </div>
        `;

        estrellas();

    } catch {

        document.getElementById("resultado").innerHTML =
            "❌ Número inválido para esa base.";
    }
}

async function obtenerClima() {

    let ciudad = document.getElementById("ciudad").value;

    let apiKey = "TU_API_KEY";

    let url =
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

    try {

        let respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Ciudad no encontrada");
        }

        let datos = await respuesta.json();

        let emoji = "☀️";

        if (datos.main.temp < 10) {
            emoji = "❄️";
        } else if (datos.main.temp < 20) {
            emoji = "🌤️";
        } else if (datos.main.temp < 30) {
            emoji = "☀️";
        } else {
            emoji = "🔥";
        }

        document.getElementById("resultado").innerHTML = `
            <div style="padding:20px;">
                <h1>${emoji}</h1>
                <h2>${datos.name}</h2>
                <h1>${datos.main.temp}°C</h1>
                <p>${datos.weather[0].description}</p>
                <p>💧 Humedad: ${datos.main.humidity}%</p>
                <p>🌬️ Velocidad del viento: ${datos.wind.speed} m/s</p>
            </div>
        `;

        estrellas();

    } catch (error) {

        document.getElementById("resultado").innerHTML =
            `<h3>❌ ${error.message}</h3>`;
    }
}

function enviarFormulario() {

    estrellas();

    alert("🌸 Gracias por completar el formulario 🌸");
}