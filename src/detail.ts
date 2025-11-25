import { fetchBook } from "./api.js";
import type { Book } from "./types.js";

const isbn = localStorage.getItem("selectedIsbn");
const mainContainer = document.querySelector('main') as HTMLBodyElement;

async function getBook():Promise<void>{
    if(!isbn) return;
    const book:Book = await fetchBook(isbn);
    renderInfo(book)
}

function renderInfo(book:Book):void {
    const {abstract, author, cover, numPages, price, publisher, subtitle, title} = book

    let content = `
        <h1>
            ${title}<br />
            <small>${subtitle}</small>
        </h1>
        <section class="row">
            <div class="column column-67">
            <h3>Abstract</h3>
            <p>
                ${abstract}
            </p>

            <h4>Details</h4>
            <ul>
                <li><strong>Author:</strong> ${author}</li>
                <li><strong>Publisher:</strong> ${publisher}</li>
                <li><strong>Pages:</strong> ${numPages}</li>
                <li><strong>Price:</strong> ${price}</li>
            </ul>

            <button
                class="button button-outline"
                onclick="location.href='/src/'"
            >
                Back
            </button>
            </div>
            <div class="column column-33">
            <img src="${cover}" alt="" />
            </div>
        </section>`
    
    mainContainer.innerHTML = "";
    mainContainer.innerHTML = content;

}
getBook()