import { characters } from "./characters.js";

const headerContainer = document.querySelector(".header-container");
if (headerContainer) {
    fetch(new URL("./components%20/header.html", import.meta.url))
        .then(response => response.text())
        .then(data => {
            headerContainer.innerHTML = data;
        });
}


function applyCharacterStyle(element, character) {
    Object.assign(element.style, {
        color: character.color,
        ...character.style
    });
}

document.querySelectorAll(".message").forEach(box => {
    const lines = box.textContent.trim().split(/\r?\n/);

    box.innerHTML = "";

    for (const line of lines) {
        const separator = line.indexOf(":");
        if (separator === -1) { 
            const p = document.createElement("p");
            p.textContent = line.trim();
            box.appendChild(p);
            continue};

        const name = line.slice(0, separator).trim().toLowerCase();
        const message = line.slice(separator + 1).trim();

        const character = characters[name];
        if (!character) {continue};

        const p = document.createElement("p");

        const speaker = document.createElement("strong");
        speaker.textContent = (character.name || name )+ ": ";
        applyCharacterStyle(speaker, character);

        const text = document.createElement("span");
        text.textContent = character.quirk(message);

applyCharacterStyle(text, character);

        p.append(speaker, text);
        box.appendChild(p);
    }
});


async function checkUrl(url) {
    try {
        const response = await fetch(url, {
            method: "HEAD"
        });

        return response.ok;
    } catch (error) {
        return false;
    }
}



document.querySelectorAll(".pageButton").forEach(async next => {
    // 1. Pega o endereço atual do navegador
    let urlAtual = window.location.href;
    let novaUrl; 
    // 2. Remove barras no final da URL para não quebrar o código (ex: /1/ vira /1)
    if (urlAtual.endsWith('/')) {
        urlAtual = urlAtual.slice(0, -1);
    }

    // 3. Pega tudo que está depois da última barra '/'
    let partesUrl = urlAtual.split('/');
    let ultimoSegmento = partesUrl[partesUrl.length - 1];

    // 4. Converte o texto em número inteiro
    let numeroAtual = parseInt(ultimoSegmento, 10);

    // 5. Verifica se o final é realmente um número válido
    if (!isNaN(numeroAtual)) {
        // Soma 1 ao número atual
        let proximoNumero = numeroAtual + 1;
        
        // Substitui o número antigo pelo novo no final da URL
        partesUrl[partesUrl.length - 1] = proximoNumero;
        novaUrl = partesUrl.join('/'); }
    
    if ( await checkUrl(novaUrl)) {
        if (next.innerText.trim() == "") { next.innerText = "==>";}
        if (!next.getAttribute("href")?.trim()) {next.href = novaUrl;};
    }
    else { if (!next.getAttribute("href")?.trim()) {next.remove()}};
})
