// ==========================
// CLASSE CARRO
// ==========================

class Carro {

    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    buzinar() {
        alert(`🚗 ${this.modelo}: Biiii Biiii!`);
    }

}

// ==========================
// PREVIEW DA MARCA
// ==========================

function atualizarPreview() {

    let marcaDigitada =
        document.getElementById("marca").value;

    document.getElementById("preview").innerText =
        marcaDigitada;

}

// ==========================
// FABRICAR CARRO
// ==========================

function fabricarCarro() {

    let marca =
        document.getElementById("marca").value;

    let modelo =
        document.getElementById("modelo").value;

    let ano =
        Number(document.getElementById("ano").value);

    if (!marca || !modelo || !ano) {
        alert("Preencha todos os campos!");
        return;
    }

    // Instanciando objeto
    let novoCarro =
        new Carro(marca, modelo, ano);

    let divCarro =
        document.createElement("div");

    divCarro.classList.add("carro");

    divCarro.innerHTML = `
        <h3>${novoCarro.marca}</h3>
        <p><strong>Modelo:</strong> ${novoCarro.modelo}</p>
        <p><strong>Ano:</strong> ${novoCarro.ano}</p>
        <small>Clique para buzinar</small>
    `;

    // Evento de clique
    divCarro.onclick = function () {
        novoCarro.buzinar();
    };

    document
        .getElementById("patio")
        .appendChild(divCarro);

    // Limpar campos
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("ano").value = "";

    document.getElementById("preview").innerText = "---";
}