const books = [
	{
		title: "The Great Gatsby",
		category: "Fiction",
		image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJvb2t8ZW58MHx8MHx8fDA%3D",
		borrowed: false,
	},
	{
		title: "Sapiens: A Brief History of Humankind",
		category: "Non-Fiction",
		image: "https://plus.unsplash.com/premium_photo-1681412205159-a40ee8b7e32e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Ym9va3xlbnwwfHwwfHx8MA%3D%3D",
		borrowed: false,
	},
	{
		title: "A Brief History of Time",
		category: "Science",
		image: "https://images.unsplash.com/photo-1510172951991-856a654063f9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJvb2t8ZW58MHx8MHx8fDA%3D",
		borrowed: false,
	},
	{
		title: "To Kill a Mockingbird",
		category: "Fiction",
		image: "https://media.istockphoto.com/id/1460007178/photo/library-books-on-table-and-background-for-studying-learning-and-research-in-education-school.webp?a=1&b=1&s=612x612&w=0&k=20&c=QsnFz7rujdYTsK1Ts5IpkyTHCWb_ZtJONvTOAW2hPCI=",
		borrowed: false,
	},
	{
		title: "The Selfish Gene",
		category: "Science",
		image: "https://images.unsplash.com/photo-1577627444534-b38e16c9d796?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGJvb2t8ZW58MHx8MHx8fDA%3D",
		borrowed: false,
	},
	{
		title: "Educated",
		category: "Non-Fiction",
		image: "https://plus.unsplash.com/premium_photo-1677187301535-b46cec7b2cc8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fGJvb2t8ZW58MHx8MHx8fDA%3D",
		borrowed: false,
	},
];

const booksGrid = document.getElementById("booksGrid");
const historyList = document.getElementById("historyList");

// Display books and disable borrow button if already borrowed
function displayBooks(filteredBooks) {
	booksGrid.innerHTML = "";
	filteredBooks.forEach((book) => {
		const card = document.createElement("div");
		card.className = "book-card";

		const borrowBtn = book.borrowed
			? `<button disabled style="background-color: gray; cursor: not-allowed;">Borrowed</button>`
			: `<button onclick="borrowBook('${book.title}')">Borrow</button>`;

		card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>Category: ${book.category}</p>
                ${borrowBtn}
            </div>
        `;
		booksGrid.appendChild(card);
	});
}

function searchBooks() {
	const query = document.getElementById("searchInput").value.toLowerCase();
	const filtered = books.filter((book) =>
		book.title.toLowerCase().includes(query),
	);
	displayBooks(filtered);
}

function filterCategory(category, event) {
	document
		.querySelectorAll(".categories button")
		.forEach((btn) => btn.classList.remove("active"));
	event.target.classList.add("active");
	const filtered =
		category === "all"
			? books
			: books.filter((book) => book.category === category);
	displayBooks(filtered);
}

// Borrow a book
function borrowBook(title) {
	const book = books.find((b) => b.title === title);
	if (book && !book.borrowed) {
		book.borrowed = true; // mark as borrowed
		updateHistory(title, "Borrowed");
		displayBooks(books);
		alert(`${title} borrowed!`);
	} else {
		alert(`${title} is already borrowed.`);
	}
}

// Return a book
function returnBook(title) {
	const book = books.find((b) => b.title === title);
	if (book && book.borrowed) {
		book.borrowed = false; // mark as available
		updateHistory(title, "Returned");
		displayBooks(books);
		alert(`${title} returned!`);
	}
}

// Update borrow/return history
function updateHistory(title, action) {
	const li = document.createElement("li");
	li.textContent = `${title} - ${action} on ${new Date().toLocaleDateString()}`;
	if (action === "Borrowed") {
		const returnBtn = document.createElement("button");
		returnBtn.textContent = "Return";
		returnBtn.style.marginLeft = "10px";
		returnBtn.onclick = () => returnBook(title);
		li.appendChild(returnBtn);
	}
	historyList.appendChild(li);
}

// Initial display
displayBooks(books);
