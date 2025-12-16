// Student Name: Jamar Brown

// Student ID: 23778313

// Setting up the navbar for all my links in an object

var navbar = [
    { href: "index.html", text: "Index Page"},
    { href: "about.html", text: "About Us"},
    { href: "contact.html", text: "Contact"},
    { href: "products1.html", text: "Products 1"},
    { href: "products2.html", text: "Products 2"},
    { href: "products3.html", text: "Products 3"},
    { href: "products4.html", text: "Products 4"},
    { href: "cart.html", text: '<i class="fa fa-shopping-cart"></i> Shopping Cart'}
];


// Putting cart function above the functions to insure that the products in the cart table

function displayCartItems() {
    const cartItems = 
        JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartItemsContainer = 
       document.getElementById('cart-items');
    // Clearing previous items
    cartItemsContainer.innerHTML = ''; 
    cartItems.forEach((item, index) => {
        const cartRow = document.createElement('tr');
        // This creates the row on the actual cart
        cartRow.innerHTML = `
        <td><img src="images/${item.image}" 
            alt="${item.name}" width="100"></td>
        <td>${item.name}</td>
        <td align='right'>${item.quantity}</td>
        <td align='right'>$${item.price.toFixed(2)}</td>
        <td align='right'>
            $${(item.price * item.quantity).toFixed(2)}
        </td>
        <td>
            <button class="button2" onclick="removeFromCart(${index})">
            Remove</button></td>`;
            // Add CSS classes to style the table cells for spacing
        cartRow.querySelectorAll('td').forEach(td => {
            td.classList.add('cart-item-cell');
        });
        // Append the cart row to the cart items container
        cartItemsContainer.appendChild(cartRow);
    });
    // Update the total cart value
    updateCartTotal(cartItems);
}

// This to call on the function displayCartItems
displayCartItems();





var y = ""; // setting the y to be blank
    // Making the links for the javascript pages


// Start of function for links
function init_links() {


    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

    for (var i = 0; i < navbar.length; i++) {
        // make a javascript loop that will loop throught the entire  navbar
        var navFileName = navbar[i].href.split('/').pop();

        // If statement if the file name is on a certain page than it will create an active link if false then put regular link
        if (fileName === navFileName) {


            y += `<a  class="nav-button active" href="${navbar[i].href}">
            ${navbar[i].text}</a>
    `;
        } else {
            y += `<a class="nav-button" href="${navbar[i].href}">${navbar[i].text}</a>
    `;
        }

    }
    document.getElementById("javascript_links").innerHTML = y;


}

// End of the function for links


// This is the start of the remove from cart function

function removeFromCart(index) {
   const cartItems = 
      JSON.parse(localStorage.getItem('cartItems')) || [];
   // placing the items from the cart inside of an array
   const item = cartItems[index];
   if (item.quantity > 1) {
      // Decrement quantity if it's more than 1
      item.quantity--; 
   } else {
      // Remove item if quantity is 1
      cartItems.splice(index, 1); 
   }
   // Updating the localStorage
   localStorage.setItem('cartItems', JSON.stringify(cartItems)); 
   // Updating the cart display
   displayCartItems();

   // End of the remove From cartfunction
}

// This is the start of the updateCartTotal function

function updateCartTotal(cartItems) {
    const cartTotalAmount = 
        document.getElementById('cart-total-amount');
    const totalAmount = 
        cartItems.reduce((total, item) => 
        total + (item.price * item.quantity), 0);
    cartTotalAmount.textContent = `$${totalAmount.toFixed(2)}`;
}

// End of the updateCartTotal

// This is the start of clear cart fuction 

function clearCart() {
    // Remove cart items from localStorage
    localStorage.removeItem('cartItems');
    // Update cart display
    displayCartItems();
}

// End of clearCart function


// Created an addEventListener for my main functions
window.addEventListener("load", init_links);