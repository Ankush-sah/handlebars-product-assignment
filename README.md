# Custom Handlebars Helpers with Filtered API Data

A small React application that fetches one product from DummyJSON and renders it with a Handlebars template.

## Requirements demonstrated

1. Fetches `https://dummyjson.com/products/1`.
2. Registers the `formatCurrency` Handlebars helper before the React component renders.
3. Formats the price to two decimal places, for example `$549.00`.
4. Loops through the `tags` array with `{{#each tags}}`.
5. Uses Handlebars' built-in `@first` variable to apply `tag--first` only to the first tag.
6. Shows a loading state and does not render the Handlebars template until product data is available.
7. Shows an error message if the request fails.

## Run the project

Install Node.js if it is not already installed. Then open this project folder in a terminal and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Create a production build

```bash
npm run build
```

The generated production files will be placed in the `dist` folder.

## Main implementation

- `src/App.jsx`: API request, custom helper, Handlebars template, and loading/error states.
- `src/App.css`: product card and tag styling.
- `src/index.css`: global page styles.
