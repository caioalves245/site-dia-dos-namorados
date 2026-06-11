const inicio = new Date("2022-10-20");

const hoje = new Date();

const diff = hoje - inicio;

const dias = Math.floor(
    diff / (1000 * 60 * 60 * 24)
);

const anos = Math.floor(dias / 365);

const meses = Math.floor(
    (dias % 365) / 30
);

const diasRestantes =
    (dias % 365) % 30;

document.getElementById("contador").innerHTML = `
    ${anos} anos <br>
    ${meses} meses <br>
    ${diasRestantes} dias
`;

function criarCoracao(){

    const heart =
    document.createElement("div");

    heart.innerHTML = "❤️";

    heart.classList.add("heart");

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 10 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(criarCoracao, 800);