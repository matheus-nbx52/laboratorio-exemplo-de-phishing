// Lógica do Cronômetro Regressivo (5 minutos)
function iniciarCronometro(duracao, display) {
    let timer = duracao, minutos, segundos;
    setInterval(function () {
        minutos = parseInt(timer / 60, 10);
        segundos = parseInt(timer % 60, 10);

        minutos = minutos < 10 ? "0" + minutos : minutos;
        segundos = segundos < 10 ? "0" + segundos : segundos;

        display.textContent = minutos + ":" + segundos;

        if (--timer < 0) {
            timer = duracao; 
        }
    }, 1000);
}

// Inicialização automática do cronômetro ao carregar a página
window.onload = function () {
    const cincoMinutos = 60 * 5;
    const display = document.querySelector('#timer');
    iniciarCronometro(cincoMinutos, display);
};

// Captura e Exposição de TODOS os dados confidenciais coletados
function capturarDados(event) {
    event.preventDefault();
    const cpf = document.getElementById('cpf').value;
    const rg = document.getElementById('rg').value;
    const cartao = document.getElementById('cartao').value;
    const validade = document.getElementById('validade').value;
    const cvv = document.getElementById('cvv').value;
    const senha = document.getElementById('senha').value;
    
    console.log("==================================================");
    console.log(" PROCON-PE: ALERTA DE CAPTURA TOTAL DE CRIME ");
    console.log(" DOCUMENTOS (Clonagem): CPF:", cpf, " | RG:", rg);
    console.log(" FINANCEIRO (Cartão): Nro:", cartao, " | Val:", validade, " | CVV:", cvv);
    console.log(" AUTENTICAÇÃO (Senha/PIN):", senha);
    console.log("==================================================");
    
    alert(
        "⚠️ VEJA O QUE VOCÊ ACABOU DE ENTREGAR:\n\n" +
        "• Seus Documentos (CPF e RG) foram interceptados.\n" +
        "• Os dados do seu Cartão (Número, Validade e CVV) foram expostos.\n" +
        "• Sua Senha bancária secreta caiu direto na mão do atacante.\n\n" +
        "Aperte F12 para ver o painel do criminoso recebendo tudo ao vivo."
    );
}