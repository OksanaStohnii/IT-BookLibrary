# IT-Book Library

A small client-side web application for the IT library of Foobar Town.
The app displays a list of IT books, allows filtering by title and publisher, and lets the user manage a list of favorite books stored locally in the browser.

## Features

Display all books in a table

Search books by title

Filter books by publisher (publisher list updates dynamically based on search results)

Book detail page

Favorites list

Persistent favorites using localStorage

Pure TypeScript + DOM manipulation (no frameworks or component libraries)

## How to Run

### Install dependencies

```bash
npm install
```

### Start the REST API (bookmonkey-api)

```bash
npx bookmonkey-api
```

### API runs at:

```bash
http://localhost:4730
```

### Start a local static server for the project

```bash
npm start
```

### Then open the app at:

```bash
http://localhost:3000/src/
```
