import type { Book } from "./types.js";

export function filterByTitle(books: Book[], query: string): Book[] {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter((b) => b.title.toLowerCase().includes(q));
}

export function extractPublishers(books: Book[]): string[] {
    const set = new Set<string>();
    books.forEach((b) => {
        const name = b.publisher?.trim();
        if (name) set.add(name);
    });
    return Array.from(set).sort();
    }

export function buildTitleCountLabel(books: Book[], label: string): string {
    return `${books.length} ${label}`;
}