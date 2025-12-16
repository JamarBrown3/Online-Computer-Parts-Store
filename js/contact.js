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





var y = ""; // Setting the y to be blank
    // Making the links for the javascript pages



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


// Function for contact information to pop up in javascript

// End of init function

function collectData() {
    console.log("Inside the collect Data");
    // Create variables
    var first_name = "";
    var last_name = "";
    var comment = "";
    var countries = "";
    // Get values from form elements
    first_name = document.getElementById("fname").value;
    console.log("First Name: " + first_name);
    last_name = document.getElementById("lname").value;
    console.log("Last Name: " + last_name);
    comment = document.getElementById("subject").value;
    console.log("Subject: " + comment);
    countries = document.getElementById("country").value;
    console.log("Country: f" + countries);

}

// End of the contact information javascript


// Created an addEventListener for my contact function to work without using onclick buttons
document.getElementById("contacted").addEventListener("click", collectData);

// Created an addEventListener for my main functions
window.addEventListener("load", init_links);
 

