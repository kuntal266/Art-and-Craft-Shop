function addToCart(name, price){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({name:name, price:price});

localStorage.setItem("cart", JSON.stringify(cart));

alert(name + " added to cart");

}

function displayCart(){

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cart-items");

let total = 0;

container.innerHTML = "";

if(cartItems.length === 0){
container.innerHTML = "<p>Your cart is empty</p>";
document.getElementById("total").innerText = "";
return;
}

cartItems.forEach((item,index)=>{

let div = document.createElement("div");

div.style.marginBottom = "10px";

div.innerHTML = `
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">Remove</button>
`;

container.appendChild(div);

total += item.price;

});

document.getElementById("total").innerText = "Total: ₹" + total;

}

function removeItem(index){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index,1);

localStorage.setItem("cart", JSON.stringify(cart));

displayCart();

}



function registerUser(event){

event.preventDefault();

let username = document.getElementById("username").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

let user = {
username: username,
email: email,
password: password
};

localStorage.setItem("user", JSON.stringify(user));

alert("Registration successful");

window.location.href = "login.html";

}

function loginUser(event){

event.preventDefault();

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

let savedUser = JSON.parse(localStorage.getItem("user"));

if(savedUser && email === savedUser.email && password === savedUser.password){

alert("Login successful");

window.location.href = "index.html";

}else{

alert("Invalid email or password");

}

}