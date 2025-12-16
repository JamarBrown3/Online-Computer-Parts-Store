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





var y = ""; // setting the y to be blank
    // Making the links for the javascript pages


// Start of for loop for java script links

function init_linked() {

    // Need to get the name of the file name
    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

    // Start of for loop for javascript links 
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
    // End of for loop for javascript links

    // This will return the java script links
    document.getElementById("javascript_links").innerHTML = y;
}

// Created an addEventListener for my main functions
window.addEventListener("load", init_linked);

