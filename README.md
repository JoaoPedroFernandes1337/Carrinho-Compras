# 🛒 Carrinho de Compras

![Status do Projeto](https://img.shields.io/badge/Status-Concluído-green)

Este projeto é uma aplicação web simples de um **Carrinho de Compras**, desenvolvida para praticar lógica de programação e manipulação do DOM com JavaScript. O objetivo é permitir que o usuário adicione produtos, defina quantidades e veja o cálculo automático do valor total.

## 📱 Funcionalidades

- [x] **Adicionar Produtos:** Seleção de produtos pré-definidos com valores variados.
- [x] **Cálculo Automático:** Multiplica a quantidade pelo valor unitário do produto.
- [x] **Acumulador de Total:** Soma o valor de todos os itens adicionados ao carrinho.
- [x] **Validação de Entrada:** Impede a adição de produtos com quantidade zero ou negativa.
- [x] **Limpar Carrinho:** Reseta a lista de produtos e zera o valor total.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica da página.
- **CSS3:** Estilização.
- **JavaScript (ES6):** Lógica de interação e manipulação de dados.

## 🧠 Aprendizados

Durante o desenvolvimento deste projeto, foram aplicados os seguintes conceitos:

* **Manipulação do DOM:** Uso de `document.getElementById`, `.value`, `.innerHTML` e `.textContent`.
* **Tratamento de Strings:** Uso do método `.split()` para separar o nome do produto do seu preço (ex: transformar `"Celular - R$1400"` em um valor numérico `1400`).
* **Lógica de Variáveis:** Diferença entre escopo local (dentro das funções) e escopo global (para manter o `totalGeral`).
* **Validação de Dados:** Uso de condicional `if/else` para garantir a integridade das entradas do usuário.

## 📂 Como rodar o projeto

1. Clone este repositório:
```bash
git clone https://github.com/JoaoPedroFernandes1337/Carrinho-Compras.git
