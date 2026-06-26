const carros = [

{
nome:"Mercedes-AMG GT R",
preco:950000,
imagem:"https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"Audi RS8",
preco:780000,
imagem:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"Bugatti Chiron",
preco:6500000,
imagem:"https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"Ferrari 488 GTB",
preco:4300000,
imagem:"https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"Porsche 911 Turbo S",
preco:1700000,
imagem:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"Mustang GT Shelby",
preco:4800000,
imagem:"https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"BMW M4 Competition",
preco:890000,
imagem:"https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"BMW M2 ",
preco:2100000,
imagem:"https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=1200&auto=format&fit=crop"
},

{
nome:"Lamborguini Aventador",
preco:1600000,
imagem:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop"
}

];

const container =
document.getElementById("cars-container");

let carrinho = [];

carros.forEach(carro => {

container.innerHTML += `

<div class="car-card">

<img src="${carro.imagem}">

<div class="car-info">

<h3>${carro.nome}</h3>

<p>
Superesportivo premium de alta performance.
</p>

<div class="price">
R$ ${carro.preco.toLocaleString('pt-BR')}
</div>

<button onclick="adicionarCarrinho('${carro.nome}', ${carro.preco})">
Adicionar ao Carrinho
</button>

</div>

</div>

`;

});

function adicionarCarrinho(nome, preco){

carrinho.push({
nome,
preco
});

atualizarCarrinho();

}

function atualizarCarrinho(){

const cartItems =
document.getElementById("cart-items");

const cartCount =
document.getElementById("cart-count");

const cartTotal =
document.getElementById("cart-total");

cartItems.innerHTML = "";

let total = 0;

carrinho.forEach(item => {

total += item.preco;

cartItems.innerHTML += `

<div class="cart-item">

<h3>${item.nome}</h3>

<p>
R$ ${item.preco.toLocaleString('pt-BR')}
</p>

</div>

`;

});

cartCount.innerText =
carrinho.length;

cartTotal.innerText =
`Total: R$ ${total.toLocaleString('pt-BR')}`;

}

function abrirCarrinho(){

document
.getElementById("cartSidebar")
.classList.add("active");

}

function fecharCarrinho(){

document
.getElementById("cartSidebar")
.classList.remove("active");

}

function scrollCars(){

document
.getElementById("cars")
.scrollIntoView();

}

document
.getElementById("loginForm")
.addEventListener("submit", function(e){

e.preventDefault();

alert("Login realizado com sucesso! 🚗🔥");

});