var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");
var addpopupbutton = document.getElementById("add-popup-button");
var cancelpopup = document.getElementById("cancel-popup");

addpopupbutton.addEventListener("click", function() {
    popupoverlay.style.display = "block";
    popupbox.style.display = "block";
});


cancelpopup.addEventListener("click", function(event) {
    event.preventDefault();
    popupoverlay.style.display = "none";
    popupbox.style.display = "none";
});

var Container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktitleinput = document.getElementById("book-title-input");
var bookautherinput = document.getElementById("book-auther-input");
var bookdescriptioninput = document.getElementById("book-description-input");

addbook.addEventListener("click", function(event) {
    event.preventDefault();

    var div = document.createElement("div");
    div.setAttribute("class", "book-container");
    popupoverlay.style.display = "none";
    popupbox.style.display = "none";

    div.innerHTML = `
        <h2>${booktitleinput.value}</h2><br>
        <h5>${bookautherinput.value}</h5><br>
        <p>${bookdescriptioninput.value}</p>
        <button class="delete-button">Delete</button>
    `;

    Container.append(div);

    // Clear input fields
    booktitleinput.value = "";
    bookautherinput.value = "";
    bookdescriptioninput.value = "";

    // Delete button functionality
    var deleteBtn = div.querySelector(".delete-button");
    deleteBtn.addEventListener("click", function () {
        div.remove();
    });
});

var existingDeleteButtons = document.querySelectorAll(".book-container button");
existingDeleteButtons.forEach(function(button) {
    button.addEventListener("click", function () {
        button.parentElement.remove();
    });
});