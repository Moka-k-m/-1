let myBooksArray = JSON.parse(localStorage.getItem("books")) || [];

function displayBooks() {
  document.getElementById("bookList").innerHTML = "";
  myBooksArray.forEach((book, idx) => {
    const bookCard = document.createElement("div");
    bookCard.className = "col-md-4 mb-4";
    bookCard.innerHTML = `
      <div class="card book-card">
        <img src="${book.imageURL}" class="card-img-top" alt="Book Image">
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text">${book.description}</p>
          <div class="d-flex justify-content-between">
            <a href="${book.link}" target="_blank" class="btn btn-success">📖 قراءة</a>
            <button class="btn btn-danger delete-btn" data-idx="${idx}">🗑️ حذف</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("bookList").appendChild(bookCard);

    bookCard.querySelector(".delete-btn").addEventListener("click", function () {
      myBooksArray.splice(idx, 1);
      localStorage.setItem("books", JSON.stringify(myBooksArray));
      displayBooks();
    });
  });
}

document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("bookTitle").value;
  const description = document.getElementById("bookDescription").value;
  const link = document.getElementById("bookLink").value;
  const imageInput = document.getElementById("bookImage");

  if (!imageInput.files.length) {
    alert("من فضلك اختر صورة للكتاب 📸");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    const imageURL = event.target.result;


    myBooksArray.push({ title, description, link, imageURL });

    localStorage.setItem("books", JSON.stringify(myBooksArray));

    displayBooks();

    document.getElementById("bookForm").reset();
  };

  reader.readAsDataURL(imageInput.files[0]);
});


displayBooks();
