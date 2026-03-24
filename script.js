
function mostrarNome(nome) {
    return `Olá, ${nome}!`;
}

function calcularAreaTriangulo(base, altura) {
    let area = (base * altura) / 2;
    return `A área é: ${area} unidades²`;
}

function converterIdade(anos) {
    let meses = anos * 12;
    let dias = anos * 365;
    return `${anos} anos equivalem a ${meses} meses ou ${dias} dias.`;
}

function calcularMedia(n1, n2, n3) {
    let media = (n1 + n2 + n3) / 3;
    return `Média final: ${media.toFixed(2)}`;
}

function calcularDesconto(preco, desconto) {
    let final = preco - (preco * (desconto / 100));
    return `Valor com desconto: R$ ${final.toFixed(2)}`;
}

function tabuada(numero) {
    let lista = "";
    for (let i = 1; i <= 10; i++) {
        lista += `${numero} x ${i} = ${numero * i}<br>`;
    }
    return lista;
}

function converterMedida(metros) {
    return `${metros}m equivalem a ${metros * 100}cm`;
}

function executarMostrarNome() {
    const nome = document.getElementById('inputNome').value;
    document.getElementById('res1').innerHTML = mostrarNome(nome || "Visitante");
}

function executarArea() {
    const b = Number(document.getElementById('baseT').value);
    const a = Number(document.getElementById('altT').value);
    document.getElementById('res2').innerHTML = calcularAreaTriangulo(b, a);
}

function executarIdade() {
    const anos = Number(document.getElementById('idadeAnos').value);
    document.getElementById('res3').innerHTML = converterIdade(anos);
}

function executarMedia() {
    const n1 = Number(document.getElementById('n1').value);
    const n2 = Number(document.getElementById('n2').value);
    const n3 = Number(document.getElementById('n3').value);
    document.getElementById('res5').innerHTML = calcularMedia(n1, n2, n3);
}

function executarDesconto() {
    const p = Number(document.getElementById('preco').value);
    const d = Number(document.getElementById('desc').value);
    document.getElementById('res6').innerHTML = calcularDesconto(p, d);
}

function executarTabuada() {
    const n = Number(document.getElementById('numTab').value);
    document.getElementById('res7').innerHTML = tabuada(n);
}

function executarMedida() {
    const m = Number(document.getElementById('metros').value);
    document.getElementById('res8').innerHTML = converterMedida(m);
}