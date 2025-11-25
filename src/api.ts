import { Book } from "./types";

const _apiBase = 'http://localhost:4730';

export async function fetchBooks(): Promise<Book[]>  {
const res = await fetch(`${_apiBase}/books`);
if (!res.ok) throw new Error(`API error: ${res.status}`);
return await res.json();
}

export async function fetchBook(isbn:string): Promise<Book>  {
const res = await fetch(`${_apiBase}/books/${isbn}`);
if (!res.ok) throw new Error(`API error: ${res.status}`);
return await res.json();
}