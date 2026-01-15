let totalGeral = 0;
let carrinho = document.getElementById("lista-produtos");
let carrinhoTotal = document.getElementById('valor-total');

limpar();

function adicionar() {
    let produto = document.getElementById("produto").value;
    let quantidade = document.getElementById("quantidade").value;

    if (quantidade <= 0 || !quantidade) {
        alert('Por favor, insira uma quantidade válida!');
        return;
    }

    let nomeProduto = produto.split('-')[0];
    let precoUnitario = produto.split('R$')[1];
    
    let precoTotal = precoUnitario * quantidade;
    totalGeral += precoTotal;

    carrinho.innerHTML += `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${precoTotal}</span>
        </section>`;

    carrinhoTotal.textContent = `R$${totalGeral}`;
 
    document.getElementById("quantidade").value = "";
}

function limpar() {
    totalGeral = 0;
    carrinho.innerHTML = '';
    carrinhoTotal.textContent = 'R$0';
}