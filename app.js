let popupOverlay = document.querySelector(".popup-overlay");
let bookContainer = document.querySelector(".popup-container");
let cancelBtn = document.querySelector(".cancel-btn");
let saveBtn = document.querySelector(".add-btn");
let deleteBtn = document.querySelector(".delete-btn");

let showContainer = document.querySelector(".add-container");

let allBooks = document.querySelector(".books");
let bookInpName = document.querySelector(".bookInp-name");
let bookInpAuthor = document.querySelector(".bookInp-author");
let bookInpDescription = document.querySelector(".bookInp-description");

let mode = document.querySelector(".toggle-mode");
let navbar = document.querySelector(".navbar-container");
let bookDisplayName = document.querySelectorAll(".book-name");
let bookDisplayContainer = document.querySelectorAll(".book-container");
let deleteBtns = document.querySelectorAll(".delete-btn");
let inputs = document.querySelectorAll("input");
let txtArea = document.querySelector("textarea");
let popBtns = document.querySelectorAll(".popup-btn");

function bookBackground() {
  if (!allBooks.children.length == 0) {
    if (mode.getAttribute("src") === "Images/light.png") {
      allBooks.style.backgroundColor = "#f1f1f1";
    } else {
      allBooks.style.backgroundColor = "#121212";
    }
  } else {
    allBooks.style.backgroundColor = "#fff";
  }
}

bookBackground();

function showpopup() {
  popupOverlay.style.display = "block";
  bookContainer.style.display = "flex";
}

function hidepopup() {
  console.log("is-triggered");
  popupOverlay.style.display = "none";
  bookContainer.style.display = "none";
}

function addBook() {
  if (
    bookInpName.value.trim() == "" ||
    bookInpAuthor.value.trim() == "" ||
    bookInpDescription.value.trim() == ""
  ) {
    return;
  }

  let bookName = bookInpName.value;
  let author = bookInpAuthor.value;
  let description = bookInpDescription.value;

  let booksSection = document.querySelector(".books");
  let newBookContainer = document.createElement("div");
  newBookContainer.classList.add("book-container");
  let newBookName = document.createElement("h2");
  newBookName.classList.add("book-name");
  let newAuthorName = document.createElement("h3");
  newAuthorName.classList.add("author-name");
  let newDescription = document.createElement("p");
  newDescription.classList.add("content");
  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");

  newBookName.textContent = bookName;
  newBookContainer.append(newBookName);

  newAuthorName.textContent = author;
  newBookContainer.append(newAuthorName);

  newDescription.innerHTML = description.replace(/\n/g, "<br>");
  newBookContainer.append(newDescription);

  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("onclick", "deleteContainer(event)");
  newBookContainer.append(deleteBtn);

  booksSection.append(newBookContainer);

  bookBackground();
  hidepopup();
  bookInpName.value = "";
  bookInpAuthor.value = "";
  bookInpDescription.value = "";
}

function deleteContainer(event) {
  if (event.target.classList.contains("delete-btn")) {
    console.log("is triggered");
    event.target.parentElement.remove();
  }

  bookBackground();
}

function switchMode() {
  if (mode.getAttribute("src") === "Images/light.png") {
    mode.setAttribute("src", "Images/dark.png");

    document.body.classList.add("body-dark-mode");
    navbar.classList.add("navbar-container-dark-mode");

    bookDisplayName.forEach((name) => {
      name.classList.add("book-name-dark-mode");
    });

    bookDisplayContainer.forEach((container) => {
      container.classList.add("book-container-dark-mode");
    });

    deleteBtns.forEach((btn) => {
      btn.classList.add("delete-btn-dark");
    });

    showContainer.classList.add("add-container-dark");
    bookContainer.classList.add("popup-container-dark");

    inputs.forEach((input) => {
      input.classList.add("input-dark");
    });

    txtArea.classList.add("textarea-dark");

    popBtns.forEach((btn) => {
      btn.classList.add("popup-btn-dark");
    });
  } else {
    mode.setAttribute("src", "Images/light.png");

    document.body.classList.remove("body-dark-mode");
    navbar.classList.remove("navbar-container-dark-mode");

    bookDisplayName.forEach((name) => {
      name.classList.remove("book-name-dark-mode");
    });

    bookDisplayContainer.forEach((container) => {
      container.classList.remove("book-container-dark-mode");
    });

    deleteBtns.forEach((btn) => {
      btn.classList.remove("delete-btn-dark");
    });

    showContainer.classList.remove("add-container-dark");
    bookContainer.classList.remove("popup-container-dark");

    inputs.forEach((input) => {
      input.classList.remove("input-dark");
    });

    txtArea.classList.remove("textarea-dark");

    popBtns.forEach((btn) => {
      btn.classList.remove("popup-btn-dark");
    });
  }

  bookBackground();
}

saveBtn.addEventListener("click", addBook);
cancelBtn.addEventListener("click", hidepopup);
showContainer.addEventListener("click", showpopup);
mode.addEventListener("click", switchMode);
