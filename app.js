let box1 = document.getElementById("box1")
let options = document.getElementById("select")
let the = document.getElementById("the")
async function  shop(){
    let get  = await fetch("https://fakestoreapi.com/products")
    let data =  await get.json()
    for (let i = 0; i < data.length; i++) {
box1.innerHTML +=`
<div class="the">
<img src="${data[i].image}" alt="">
 <h2>${data[i].title}</h2>
  <h4>Category: ${data[i].category}</h4>
  <p><b>Description: </b> ${data[i].description}</p>
  <strong>Price: $${data[i].price}</strong>
  <hr>
       <button onclick="buy()">Buy Now</button>
    </div>
`
    }
    let alldata  =  []
for (let i = 0; i < data.length; i++) {
if (!alldata.includes(data[i].category)) {
 alldata.push(data[i].category)
}
}
 for (let i = 0; i < alldata.length; i++) {
    options.innerHTML += `<option value="${alldata[i]}">${alldata[i]}</option>`
  }

options.addEventListener("change", () => {
  box1.innerHTML = "";
  if (options.value === "electronics") {
    for (let i = 0; i < data.length; i++) {
      if (data[i].category === "electronics") {
        box1.innerHTML += `
          <div class="the">
            <img src="${data[i].image}" alt="">
            <h2>${data[i].title}</h2>
            <h4>Category: ${data[i].category}</h4>
            <p><b>Description: </b> ${data[i].description}</p>
            <strong>Price: $${data[i].price}</strong> 
            <hr>    
            <button onclick="buy()">Buy Now</button>
          </div>
        `;
      }
    }
  }
        if (options.value === "men's clothing") {
    for (let i = 0; i < data.length; i++) {
      if (data[i].category === "men's clothing") {
        box1.innerHTML += `
          <div class="the">
            <img src="${data[i].image}" alt="">
            <h2>${data[i].title}</h2>
            <h4>Category: ${data[i].category}</h4>
            <p><b>Description: </b> ${data[i].description}</p>
            <strong>Price: $${data[i].price}</strong>
            <hr>
              <button onclick="buy()">Buy Now</button>
          </div>
        `;
      }
    }
  }
    if (options.value === "jewelery") {
    for (let i = 0; i < data.length; i++) {
      if (data[i].category === "jewelery") {
        box1.innerHTML += `
          <div class="the">
            <img src="${data[i].image}" alt="">
            <h2>${data[i].title}</h2>
            <h4>Category: ${data[i].category}</h4>
            <p><b>Description: </b> ${data[i].description}</p>
            <strong>Price: $${data[i].price}</strong>
            <hr>
                       <button onclick="buy()">Buy Now</button>
          </div>
        `;
      }
    }
  }
    if (options.value === "women's clothing") {
    for (let i = 0; i < data.length; i++) {
      if (data[i].category === "women's clothing") {
        box1.innerHTML += `
          <div class="the">
            <img src="${data[i].image}" alt="">
            <h2>${data[i].title}</h2>
            <h4>Category: ${data[i].category}</h4>
            <p><b>Description: </b> ${data[i].description}</p>
            <strong>Price: $${data[i].price}</strong>
            <hr>
<button onclick="buy()">Buy Now</button>
          </div>          
        `;
      }
    }
  }


});
}
shop()


  let count = 0
function buy() {
count++
alert("the no of things you buy is:  "+count)
}





let nam = document.getElementById("name")
let fname = document.getElementById("fname");
let email = document.getElementById("email");
let pass = document.getElementById("pass");
let age = document.getElementById("age");

function account() {
  window.location.href="sign.html"
 
}
 function sign() {
    const info = {
        name: nam.value,
        father: fname.value,
        email: email.value,
        pass: pass.value,
        age: age.value,
    };
    let exist = localStorage.getItem("info");
    let information = [];
    if (exist) {
        information = JSON.parse(exist); 
    }
    for (let i = 0; i < information.length; i++) {
        if (information[i].email === info.email) {
            alert("This email is already registered.");
            return; 
        }
    }
    information.push(info); 
    localStorage.setItem("info", JSON.stringify(information));
    window.location.href = "index.html";
}

function log() {
  window.location.href="login.html"
}
function login() {
    let naminp = document.getElementById("naminput").value;
    let mailinp = document.getElementById("e-mail").value;
    let users = localStorage.getItem("info");
    if (!users) {
        alert("No users registered");
        return;
    }

    users = JSON.parse(users);
    let found = false;

    for (let i = 0; i < users.length; i++) {
        if (users[i].name === naminp && users[i].email === mailinp) {
            found = true;
            localStorage.setItem("loggedIn", "true"); 
            break;
        }
    }

    if (found) {
        window.location.href = "main.html";
    } else {
        alert("Login failed.");
    }


}
