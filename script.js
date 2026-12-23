
"use strict";

// GLOBAL VARIABLES
const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;

let cart = [];

const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

// MODULE 1: VARIABLES AND SCOPE

function exploreVariables() {
    var oldVariable = "var example";
    let changeableVariable = 100;
    const fixedVariable = "Constant value";

    changeableVariable = 200;

    let globalResult = `Canteen: ${canteenName}
var: ${oldVariable}
let after reassignment: ${changeableVariable}
const: ${fixedVariable}`;

    function functionScope() {
        let total = 500;
        return "Function scope: " + total;
    }

    if (true) {
        let discount = 50;
        const gst = 5;

        globalResult += `\nBlock scope: Discount = ${discount}, GST = ${gst}`;
    }

    function outerFunction() {
        let outerValue = "Lexical scope works!";

        function innerFunction() {
            return outerValue;
        }

        return innerFunction();
    }

    globalResult += "\n" + functionScope();
    globalResult += "\nLexical scope: " + outerFunction();

    document.getElementById("variableOutput").textContent =
        globalResult;

    console.log(globalResult);
}

// MODULE 2: FUNCTIONS

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

function runDeclaration() {
    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").textContent =
        "Function Declaration: " + result;
}

// Function Expression
const calculateGST = function(amount) {
    return amount * gstRate;
};

function runExpression() {
    let result = calculateGST(500);

    document.getElementById("functionOutput").textContent =
        "Function Expression - GST: ₹" + result;
}

// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

function runArrow() {
    let result = calculateDiscount(500);

    document.getElementById("functionOutput").textContent =
        "Arrow Function - Discount: ₹" + result;
}

// Anonymous Function
function runAnonymous() {
    const anonymousFunction = function() {
        document.getElementById("functionOutput").textContent =
            "Anonymous Function Executed!";
    };

    anonymousFunction();
}

// IIFE
function runIIFE() {
    (function() {
        document.getElementById("functionOutput").textContent =
            "IIFE executed immediately!";
    })();
}

// Function without parameters
function welcome() {
    return "Welcome to RGUKT Canteen";
}

// Function without return value
function showMessage() {
    console.log("Order placed successfully");
}

console.log(welcome());

// MODULE 3: EVENTS

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("mouseOutput").textContent =
        "Click event triggered!";
});

mouseBtn.addEventListener("dblclick", function() {
    document.getElementById("mouseOutput").textContent =
        "Double click event triggered!";
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.background = "orange";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.background = "#176b87";
});

mouseBtn.addEventListener("mousedown", function() {
    document.getElementById("mouseOutput").textContent =
        "Mouse button pressed!";
});

mouseBtn.addEventListener("mouseup", function() {
    document.getElementById("mouseOutput").textContent =
        "Mouse button released!";
});

// Keyboard Events
document.getElementById("searchInput")
.addEventListener("keydown", function(event) {
    document.getElementById("keyboardOutput").textContent =
        "Key pressed: " + event.key;
});

document.getElementById("searchInput")
.addEventListener("keyup", function(event) {
    console.log("Key released:", event.key);
});

// Form Events
const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", function() {
    this.style.background = "#e4f4ff";
});

demoName.addEventListener("blur", function() {
    this.style.background = "white";
});

document.getElementById("demoForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formOutput").textContent =
        "Welcome " + demoName.value;
});

// Window and Document Events
document.addEventListener("DOMContentLoaded", function() {
    console.log("Page is ready!");
});

window.addEventListener("resize", function() {
    console.log("Window resized!");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolling!");
});

// MODULE 4: EVENT HANDLING AND TRIGGERS

const cartBtn = document.getElementById("cartBtn");

function cartHandler() {
    document.getElementById("triggerOutput").textContent =
        "Item added using event listener!";
}

cartBtn.addEventListener("click", cartHandler);

// DOM Event Property
document.getElementById("cartBtn").onclick = function() {
    console.log("DOM event property executed!");
};

// Inline event handler example is used by HTML buttons.

function autoAdd() {
    cartBtn.click();
}

function removeHandler() {
    cartBtn.removeEventListener("click", cartHandler);

    document.getElementById("triggerOutput").textContent =
        "Event listener removed!";
}

// dispatchEvent
document.getElementById("cartBtn")
.addEventListener("click", function() {
    const event = new Event("itemAdded");

    document.getElementById("cartItems")
    .dispatchEvent(event);
});

document.getElementById("cartItems")
.addEventListener("itemAdded", function() {
    console.log("Cart updated using dispatchEvent!");
});

// Custom Event
function generateCustomEvent() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
}

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerOutput").textContent =
        "Custom Event: Order ID " +
        event.detail.orderId +
        " - " + event.detail.status;
});

// MODULE 5: POPUP BOXES

function showAlert() {
    alert("Welcome to RGUKT Campus Canteen!");
}

function confirmOrder() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        alert("Order confirmed!");
    } else {
        alert("Order cancelled!");
    }
}

function enterCustomerName() {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("customerOutput").textContent =
            "Welcome, " + customerName + "!";
    }
}

// MODULE 6: FOOD MENU

function displayFoodItems(items = foodItems) {
    const menu = document.getElementById("foodMenu");

    menu.innerHTML = "";

    items.forEach(function(item) {
        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <button>Add to Cart</button>
        `;

        card.querySelector("button").addEventListener("click", function() {
            addToCart(item.id);
        });

        card.addEventListener("dblclick", function() {
            alert(item.name + " costs ₹" + item.price);
        });

        menu.appendChild(card);
    });
}

// SEARCH FOOD
document.getElementById("foodSearch")
.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filteredItems = foodItems.filter(function(item) {
        return item.name.toLowerCase().includes(searchValue);
    });

    displayFoodItems(filteredItems);
});

// ADD TO CART
function addToCart(id) {
    const item = foodItems.find(function(food) {
        return food.id === id;
    });

    const existingItem = cart.find(function(food) {
        return food.id === id;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCart();

    const event = new CustomEvent("cartUpdated", {
        detail: { itemName: item.name }
    });

    document.dispatchEvent(event);
}

document.addEventListener("cartUpdated", function(event) {
    console.log(event.detail.itemName + " added to cart!");
});

// UPDATE CART
function updateCart() {
    const cartContainer = document.getElementById("cartItems");

    cartContainer.innerHTML = "";

    cart.forEach(function(item) {
        const row = document.createElement("div");

        row.className = "cart-item";

        const name = document.createElement("span");
        name.textContent =
            `${item.name} - ₹${item.price} x ${item.quantity}`;

        const controls = document.createElement("div");

        const decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.addEventListener("click", function() {
            changeQuantity(item.id, -1);
        });

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.addEventListener("click", function() {
            changeQuantity(item.id, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.addEventListener("click", function() {
            removeItem(item.id);
        });

        controls.append(decrease, increase, remove);

        row.append(name, controls);

        cartContainer.appendChild(row);
    });

    calculateBill();
}

// CHANGE QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// REMOVE ITEM
function removeItem(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    updateCart();
}

// BILL CALCULATION
function calculateBill() {
    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * gstRate;

    const discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);
}

// PLACE ORDER
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const confirmed = confirm("Do you want to place this order?");

    if (!confirmed) {
        alert("Order cancelled!");
        return;
    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid customer name. Order not placed.");
        return;
    }

    const total =
        document.getElementById("finalTotal").textContent;

    alert(
        "Order placed successfully!\n" +
        "Customer: " + customerName +
        "\nTotal Amount: ₹" + total
    );

    showMessage();

    cart = [];
    updateCart();
}

// INITIALIZATION USING IIFE
(function() {
    console.log(canteenName + " initialized!");

    displayFoodItems();

    updateCart();

    document.getElementById("year").textContent =
        new Date().getFullYear();
})();
