#  Node Farm Project

A simple **Node.js server** that serves dynamic product pages using templates and data from a JSON file.  
This project demonstrates how to build a basic web server **without frameworks like Express**, handle routes, and render HTML dynamically.

---

---

##  Features

- Built-in Node.js `http` module — no Express.
- Dynamic HTML rendering using custom templates.
- URL routing for:
  - `/` or `/overview` → overview page (all products)
  - `/product?id=0` → single product page
  - `/api` → raw JSON data (API endpoint)
  - `any other route` → 404 fallback page
- Custom headers in responses.
- JSON data loaded once at startup for efficiency.

---

##  How It Works

1. **Server Setup:**  
   The app uses the native `http` module to create a simple server.

2. **Routing:**  
   The `url.parse()` function extracts `pathname` and `query` from the request URL.  
   Depending on the route, the server renders different pages.

3. **Template Replacement:**  
   The `replaceTemplate()` function replaces placeholders (like `{%PRODUCTNAME%}`) with actual product data.

4. **Data Handling:**  
   Product data is read from `dev-data/data.json` once when the app starts (not on every request).

---

##  Tech Stack

- **Node.js**
- **HTML + CSS Templates**
- **No frameworks**

---

##  Run the Project

1. **Clone the repository**
```bash
  git clone <repo-url>
  cd node-farm
   ```
2. **Install dependencies**

  ```bash
npm install
```


2. **Install dependencies**
```bash
node index.js
```


Visit in your browser

http://127.0.0.1:8000
