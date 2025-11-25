import { fetchBooks } from "./api.js";
import { extractPublishers, filterByTitle, buildTitleCountLabel } from "./utils.js";
import type { Book } from "./types.js";

const favCountEl = document.querySelector<HTMLElement>(".mainnav-number");
const displayedCountEl = document.querySelector<HTMLElement>("h2");
const tbody = document.querySelector<HTMLTableSectionElement>(".books-list");
const searchInput = document.querySelector<HTMLInputElement>("#search");
const publisherSelect = document.querySelector<HTMLSelectElement>("#by-publisher");

let favorites = new Set<string>(
  JSON.parse(localStorage.getItem("favorites") || "[]")
);

let allBooks: Book[] = [];         
let searchTerm = "";               
let selectedPublisher: string = "-";


async function getBooks(): Promise<void> {
  const books = await fetchBooks();
  allBooks = books;

  updateFavCount();
  recomputeAndRender();
}

function getFavoriteBooks(): Book[] {
  return allBooks.filter((book) => favorites.has(book.isbn));
}

function renderRows(books: Book[]): void {
  if (!tbody) return;

  tbody.innerHTML = "";

  books.forEach((book: Book) => {
    const { title, isbn, author, publisher } = book;
    const tr: HTMLTableRowElement = document.createElement("tr");

    tr.innerHTML = `
      <td>
        <button class="button button-clear fav-btn" title="Remove from favorites">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="fav"
          >
            <path
              fill-rule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </td>
      <td>${title}</td>
      <td>${isbn}</td>
      <td>${author}</td>
      <td>${publisher ?? ""}</td>
      <td>
        <button class="button detailBtn" data-isbn="${isbn}">
          Detail
        </button>
      </td>
    `;

    const favBtn = tr.querySelector<HTMLButtonElement>(".fav-btn");
    favBtn?.addEventListener("click", () => {
      removeFavorite(isbn);
    });

    const detailBtn = tr.querySelector<HTMLButtonElement>(".detailBtn");
    detailBtn?.addEventListener("click", () => {
      localStorage.setItem("selectedIsbn", isbn);
      window.location.href = `detail.html?isbn=${isbn}`;
    });

    tbody.appendChild(tr);
  });
}

function updateFavCount(): void {
  if (!favCountEl) return;
  favCountEl.textContent = `${favorites.size}`;
}

function removeFavorite(isbn: string): void {
  if (!favorites.has(isbn)) return;

  favorites.delete(isbn);
  localStorage.setItem("favorites", JSON.stringify([...favorites]));
  updateFavCount();
  recomputeAndRender();
}

function updateTitleCount(books: Book[]): void {
  if (!displayedCountEl) return;
  displayedCountEl.textContent = buildTitleCountLabel(
    books,
    "Favorites on your list"
  );
}

function renderPublisherSelect(publishers: string[]): void {
  if (!publisherSelect) return;

  const options =
    `<option value="-">-</option>` +
    publishers.map((p) => `<option value="${p}">${p}</option>`).join("");

  publisherSelect.innerHTML = options;

  publisherSelect.value =
    selectedPublisher !== "-" && publishers.includes(selectedPublisher)
      ? selectedPublisher
      : "-";
}

function recomputeAndRender(): void {
  
  const favoriteBooks = getFavoriteBooks();
  const afterTitle = filterByTitle(favoriteBooks, searchTerm);
  const publishers = extractPublishers(afterTitle);

  if (selectedPublisher !== "-" && !publishers.includes(selectedPublisher)) {
    selectedPublisher = "-";
  }

  const finalBooks =
    selectedPublisher === "-"
      ? afterTitle
      : afterTitle.filter((b) => b.publisher === selectedPublisher);

  renderRows(finalBooks);
  updateTitleCount(finalBooks);
  renderPublisherSelect(publishers);
}

searchInput?.addEventListener("input", (e) => {
  searchTerm = (e.target as HTMLInputElement).value;
  recomputeAndRender();
});

publisherSelect?.addEventListener("change", (e) => {
  selectedPublisher = (e.target as HTMLSelectElement).value;
  recomputeAndRender();
});

getBooks();