# High School Robotics Team Website

This site is built with reusable **header** and **footer** partials, injected dynamically using JavaScript.
That means you only need to update `partials/header.html` or `partials/footer.html` once and all pages update automatically.

---

## 🚀 Running the Site Locally

Because browsers block `fetch()` when opening files with `file://`, you need a local web server to test.

### Option 1: Python (recommended)
If you have Python installed, run this in your terminal from the project root:

```bash
cd robotics_site_partials
python -m http.server 8000
```

Then open your browser at:

👉 http://localhost:8000/html/index.html

### Option 2: VS Code Live Server
If you use Visual Studio Code, install the **Live Server** extension.  
Right-click on `index.html` → **Open with Live Server**.

### Option 3: Node.js http-server
If you have Node.js installed:

```bash
npm install -g http-server
cd robotics_site_partials
http-server -p 8000
```

---

## 📂 Project Structure

```
robotics_site_partials/
├── html/        # All main site pages (index.html, about.html, etc.)
├── css/         # Styles (style.css)
├── js/          # JavaScript (main.js)
├── images/      # Place your images here (logo, gallery, etc.)
└── partials/    # Shared header.html and footer.html
```

---

## 🌍 Deployment

For online hosting:
- **GitHub Pages** → Push to a GitHub repo and enable Pages.
- **Netlify** → Drag and drop the folder into https://app.netlify.com/drop for instant hosting.

