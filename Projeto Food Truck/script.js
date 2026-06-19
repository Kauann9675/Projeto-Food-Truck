
const products = [

  {
    name:"X-Burger Artesanal",
    price:28.90,
    image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000",
    description:"Hambúrguer artesanal 180g, queijo cheddar, alface, tomate e molho especial",
    ingredients:[
      "Queijo cheddar",
      "Alface",
      "Tomate",
      "Molho especial"
    ]
  },

  {
    name:"X-Bacon Deluxe",
    price:32.90,
    image:"https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000",
    description:"Hambúrguer 180g, bacon crocante, cheddar, cebola caramelizada e barbecue",
    ingredients:[
      "Bacon",
      "Cheddar",
      "Cebola caramelizada",
      "Barbecue"
    ]
  },

  {
    name:"Pizza Margherita",
    price:42.00,
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000",
    description:"Molho de tomate, mussarela de búfala, manjericão fresco e azeite",
    ingredients:[
      "Mussarela",
      "Manjericão",
      "Azeite"
    ]
  },

  {
    name:"Pizza especial",
    price:45.00,
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000",
    description:"Molho de tomate, mussarela, pepperoni e orégano",
    ingredients:[
      "Pepperoni",
      "Mussarela",
      "Orégano"
    ]
  },

  {
    name:"Batata Frita Suprema",
    price:15.00,
    image:"https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=1000",
    description:"Batatas fritas crocantes com temperos especiais e molhos à escolha",
    ingredients:[
      "Cheddar",
      "Bacon",
      "Molho especial"
    ]
  },

  {
    name:"Batata Rústica",
    price:18.00,
    image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000",
    description:"Batatas rústicas com casca, alecrim e parmesão",
    ingredients:[
      "Alecrim",
      "Parmesão"
    ]
  }

];

let cart = [];
let orders = [];

/* RENDER PRODUCTS */

function renderProducts(){

  const grid =
    document.getElementById("products-grid");

  grid.innerHTML = "";

  products.forEach((product,index)=>{

    grid.innerHTML += `

      <div class="card">

        <img src="${product.image}">

        <div class="card-content">

          <h3>${product.name}</h3>

          <p class="description">
            ${product.description}
          </p>

          <div class="card-bottom">

            <span class="price">
              R$ ${product.price.toFixed(2)}
            </span>

            <button
              class="add-btn"
              onclick="addToCart(${index})"
            >
              + Adicionar
            </button>

          </div>

          <button
            class="ingredients-btn"
            onclick="chooseIngredients(${index})"
          >
            <i class="fa-regular fa-cookie-bite"></i>
            Ingredientes
          </button>

        </div>

      </div>

    `;
  });
}

/* INGREDIENTS */

let currentProductIndex = null;

function chooseIngredients(index){

  currentProductIndex = index;

  const product = products[index];

  document.getElementById("ingredients-title").innerText =
    `Ingredientes - ${product.name}`;

  const list = document.getElementById("ingredients-list");

  list.innerHTML = "";

  product.ingredients.forEach(item => {

    list.innerHTML += `
      <label class="ingredient-item">
        <input type="checkbox" value="${item}">
        <span>${item}</span>
      </label>
    `;
  });

  document.getElementById("ingredients-modal").style.display = "flex";
}

/* UPDATE CART */

function updateCart(){

  const cartItems =
    document.getElementById("cart-items");

  const cartCount =
    document.getElementById("cart-count");

  const cartTotal =
    document.getElementById("cart-total");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item,index)=>{

    total += item.price * item.quantity;

    count += item.quantity;

    cartItems.innerHTML += `

      <div class="cart-item">

        <div class="cart-left">

          <img src="${item.image}">

          <div>

            <h3>${item.name}</h3>

            <p>
              R$ ${item.price.toFixed(2)}
            </p>

            ${
            item.removed && 
            item.removed.length > 0
            ?
            `
            <small class="removed-order">
            Sem: 
            ${item.removed.join(", ")}
            </small>
            `
            :
            ""
            }

            <div class="quantity-area">

              <button
                class="quantity-btn"
                onclick="decrease(${index})"
              >
                -
              </button>

              <span>${item.quantity}</span>

              <button
                class="quantity-btn"
                onclick="increase(${index})"
              >
                +
              </button>

            </div>

          </div>

        </div>

        <strong>
          R$
          ${(item.price * item.quantity)
            .toFixed(2)}
        </strong>

      </div>

    `;
  });

  cartCount.innerText = count;

  cartTotal.innerText =
    `R$ ${total.toFixed(2)}`;
}

/* QUANTITY */

function increase(index){

  cart[index].quantity++;

  updateCart();
}

function decrease(index){

  if(cart[index].quantity > 1){

    cart[index].quantity--;

  }else{

    cart.splice(index,1);
  }

  updateCart();
}

/* MODALS */

function openCart(){

  document
    .getElementById("cart-modal")
    .style.display = "flex";
}

function closeCart(){

  document
    .getElementById("cart-modal")
    .style.display = "none";
}

document
  .querySelector(".orders-btn")
  .addEventListener("click",()=>{

    document
      .getElementById("orders-modal")
      .style.display = "flex";

    renderOrders();
  });

function closeOrders(){

  document
    .getElementById("orders-modal")
    .style.display = "none";
}

/* FINISH ORDER */

function finishOrder(){

  if(cart.length === 0){
    alert("Carrinho vazio!");
    return;
  }

  const total = cart.reduce(
    (acc,item)=>acc + item.price * item.quantity,
    0
  );

  document.getElementById(
    "checkout-total"
  ).innerText =
    `R$ ${total.toFixed(2)}`;

  document.getElementById(
    "checkout-modal"
  ).style.display = "flex";

  closeCart();
}

/* RENDER ORDERS */

function renderOrders() {

  const list = document.getElementById("orders-list");
  const filter = document.getElementById("filterOrders").value;

  let sorted = [...orders];

  if (filter === "recent") sorted.reverse();

  if (filter === "az") {
    sorted.sort((a, b) =>
      a.customer.localeCompare(b.customer)
    );
  }

  if (filter === "payment") {
    sorted.sort((a, b) =>
      a.payment.localeCompare(b.payment)
    );
  }

  list.innerHTML = "";

  sorted.forEach(order => {

    let productsHTML = "";

    order.products.forEach(product => {

      productsHTML += `

        <div class="order-product">

          <div class="product-line">

            <span>
              ${product.quantity}x ${product.name}
            </span>

            <span>
              R$ ${(product.quantity * product.price).toFixed(2)}
            </span>

          </div>

    ${
    product.removed &&
    product.removed.length > 0
    ?
    `
    <div class="removed-order">
    Sem: ${product.removed.join(", ")}
    </div>
    `
    :
    ""
    }

        </div>

      `;
    });

    list.innerHTML += `

      <div class="order-card-new">

        <div class="order-top">

          <div>

           <h3>${order.customer}</h3>

           ${
           order.cpf
           ?
           `
           <div class="order-cpf">
           CPF: ${order.cpf}
           </div>
           `
           :
           ""
           }

<div class="order-date">
  ${order.date} • ${order.time}
</div>

          </div>

          <div class="order-price">
            R$ ${order.total.toFixed(2)}
          </div>

        </div>

        <div class="order-tags">

          <span class="tag-payment">
            ${order.payment}
          </span>

          <span class="tag-consumption">
            ${order.consumption}
          </span>

        </div>

        <div class="order-items-title">
          Itens do pedido:
        </div>

        ${productsHTML}

      </div>

    `;
  });
  document.getElementById("orders-count").innerText =
  sorted.length;
}

/* INIT */

renderProducts();

/* CHECKOUT */

function closeCheckout(){

  document
    .getElementById("checkout-modal")
    .style.display = "none";
}

document.addEventListener(
  "click",
  function(e){

    if(
      e.target.classList.contains(
        "consumption"
      )
    ){

      document
        .querySelectorAll(".consumption")
        .forEach(btn=>
          btn.classList.remove(
            "active"
          )
        );

      e.target.classList.add(
        "active"
      );
    }

    if(
      e.target.classList.contains(
        "payment"
      )
    ){

      document
        .querySelectorAll(".payment")
        .forEach(btn=>
          btn.classList.remove(
            "active"
          )
        );

      e.target.classList.add(
        "active"
      );
    }

  }
);

function confirmCheckout(){

  const customer =
    document
      .getElementById(
        "customerName"
      )
      .value
      .trim();

  if(customer === ""){

    alert(
      "Nome é obrigatório."
    );

    return;
  }

  const cpfInput = document.getElementById("customerCPF");

  cpfInput.addEventListener("input", function () {

  let cpf = this.value.replace(/\D/g, "");

  cpf = cpf.substring(0, 11);

  if (cpf.length > 9) {
    cpf = cpf.replace(
      /(\d{3})(\d{3})(\d{3})(\d{1,2})/,
      "$1.$2.$3-$4"
    );
  } else if (cpf.length > 6) {
    cpf = cpf.replace(
      /(\d{3})(\d{3})(\d{1,3})/,
      "$1.$2.$3"
    );
  } else if (cpf.length > 3) {
    cpf = cpf.replace(
      /(\d{3})(\d{1,3})/,
      "$1.$2"
    );
  }

  this.value = cpf;

  });

  cpfInput.addEventListener("keydown", function(e){

  const allowedKeys = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "Tab"
  ];

  if (
    !/[0-9]/.test(e.key) &&
    !allowedKeys.includes(e.key)
  ) {
    e.preventDefault();
  }

});

  const payment =
    document
      .querySelector(
        ".payment.active"
      )
      .dataset.value;

  const consumption =
    document
      .querySelector(
        ".consumption.active"
      )
      .dataset.value;

  const total =
    cart.reduce(

      (acc,item)=>

        acc +
        item.price *
        item.quantity

      ,0
    );

  const now =
    new Date();

  orders.push({

    customer,

    cpf,

    payment,

    consumption,

    products:[...cart],

    total,

    date:
      now.toLocaleDateString(),

    time:
      now.toLocaleTimeString()
  });

  cart = [];

  updateCart();

  closeCheckout();

  closeCart();

  renderOrders();

  document.getElementById(
    "customerName"
  ).value = "";

  document.getElementById(
    "customerCPF"
  ).value = "";

  alert(
    "Pedido finalizado!"
  );
}

function confirmIngredients(){

  const checkboxes =
    document.querySelectorAll(
      "#ingredients-list input:checked"
    );

  const removed = [];

  checkboxes.forEach(box=>{

    removed.push(box.value);

  });

  products[currentProductIndex].removed =
    removed;

  document
    .getElementById("ingredients-modal")
    .style.display = "none";
}

function addToCart(index){

  const product = products[index];

  const removed =
    product.removed || [];

  const existing =
    cart.find(item =>

      item.name === product.name &&

      JSON.stringify(item.removed)
      ===
      JSON.stringify(removed)

    );

  if(existing){

    existing.quantity++;

  }else{

    cart.push({

      ...product,

      quantity:1,

      removed:[...removed]

    });

  }

  updateCart();

  openCart();

  product.removed = [];
}

function closeIngredients(){

  document.getElementById(
    "ingredients-modal"
  ).style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {

  const cpfInput = document.getElementById("customerCPF");

  cpfInput.addEventListener("input", function () {

    let cpf = this.value.replace(/\D/g, "");
    cpf = cpf.substring(0, 11);

    if (cpf.length > 9) {
      cpf = cpf.replace(
        /(\d{3})(\d{3})(\d{3})(\d{1,2})/,
        "$1.$2.$3-$4"
      );
    } else if (cpf.length > 6) {
      cpf = cpf.replace(
        /(\d{3})(\d{3})(\d{1,3})/,
        "$1.$2.$3"
      );
    } else if (cpf.length > 3) {
      cpf = cpf.replace(
        /(\d{3})(\d{1,3})/,
        "$1.$2"
      );
    }

    this.value = cpf;
  });

});