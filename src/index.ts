import { fetchBooks } from "./api.js";
import type { Book } from "./types.js";
import {
  extractPublishers,
  filterByTitle,
  buildTitleCountLabel,
} from "./utils.js";

const tbody = document.querySelector(".books-list") as HTMLTableSectionElement | null;
const favCountEl = document.querySelector<HTMLElement>(".mainnav-number");
const searchInput = document.querySelector<HTMLInputElement>("#search");
const displayedCountEl = document.querySelector<HTMLElement>("h2");
const publisherSelect = document.querySelector<HTMLSelectElement>("#by-publisher");

let favorites = new Set<string>(JSON.parse(localStorage.getItem("favorites") || "[]"));

let allBooks: Book[] = []; 
let searchTerm = "";              
let selectedPublisher: string = "-";

async function getBooks(): Promise<void> {
  const books = await fetchBooks();
  allBooks = books;

  updateFavCount();
  recomputeAndRender();
}

function renderRows(books: Book[]): void {
  if (!tbody) return;

  tbody.innerHTML = "";

  books.forEach((book: Book) => {
    const { title, isbn, author, publisher } = book;
    const tr: HTMLTableRowElement = document.createElement("tr");

    tr.innerHTML = `
      <td>
        <button class="button button-clear fav-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="${favorites.has(isbn) ? "currentColor" : "none"}"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="fav"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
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
      updateFavorite(isbn, favBtn);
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

function updateFavorite(isbn: string, favBtn: HTMLButtonElement): void {
  const svg = favBtn.querySelector("svg");
  if (!svg) return;

  if (favorites.has(isbn)) {
    favorites.delete(isbn);
    svg.setAttribute("fill", "none");
  } else {
    favorites.add(isbn);
    svg.setAttribute("fill", "currentColor");
  }

  localStorage.setItem("favorites", JSON.stringify([...favorites]));
  updateFavCount();
}

function updateTitleCount(books: Book[], label: string): void {
  if (!displayedCountEl) return;
  displayedCountEl.textContent = buildTitleCountLabel(books, label);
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

  const afterTitle = filterByTitle(allBooks, searchTerm);

  const publishers = extractPublishers(afterTitle);

  if (selectedPublisher !== "-" && !publishers.includes(selectedPublisher)) {
    selectedPublisher = "-";
  }

  const finalBooks =
    selectedPublisher === "-"
      ? afterTitle
      : afterTitle.filter((b) => b.publisher === selectedPublisher);

  renderRows(finalBooks);
  updateTitleCount(finalBooks, "Books displayed");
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

export { updateFavCount };