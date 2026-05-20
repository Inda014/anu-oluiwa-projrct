# Anuoluwa Babiesnest - Local Setup & Hosting Guide

This guide describes how to run and deploy **Anuoluwa Babiesnest** on your local machine using **Visual Studio Code (VS Code)** and **XAMPP (Apache)**.

---

## Method 1: Interactive Development Mode (Using VS Code)
This is the recommended way to edit code and test live features with hot-reloading.

### Prerequisites
1. Download and install [Node.js](https://nodejs.org/) (includes `npm`).
2. Download and install [VS Code](https://code.visualstudio.com/).

### Execution Steps
1. **Open the Project Folder** in VS Code (File -> Open Folder -> Choose this project folder).
2. **Open the Terminal** in VS Code (Terminal -> New Terminal, or press `` Ctrl + ` ``).
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Boot the Live Dev Server**:
   ```bash
   npm run dev
   ```
5. **Open in Browser**: Ctrl+Click the link displayed in the terminal (usually `http://localhost:3000` or `http://localhost:5173`) to view and interact with the application.

---

## Method 2: Offline Production Hosting (Using XAMPP Apache)
This allows your website to be served offline through XAMPP's Apache web server, representing a real deployment.

### Steps to Deploy to XAMPP:
1. **Install and Open XAMPP**: Make sure Apache is installed and turned ON in the XAMPP Control Panel.
2. **Compile the Static Site**:
   In your VS Code terminal, run the compilation script:
   ```bash
   npm run build
   ```
   This will instantly generate a folder named `dist` in your root directory containing highly optimized HTML, JS, and CSS code.
   
3. **Move to `htdocs` Directory**:
   - Create a subfolder inside your XAMPP installation directory (normally `C:\xampp\htdocs\` on Windows or `/Applications/XAMPP/htdocs/` on macOS).
   - Name the folder `anuoluwa-babiesnest`.
   - Copy **all contents** from the generated `dist` folder directly into `C:\xampp\htdocs\anuoluwa-babiesnest\`.

4. **Access in Web Browser**:
   Open your browser and navigate to:
   ```text
   http://localhost/anuoluwa-babiesnest/
   ```
   *(Because the project is built using relative base paths (`base: "./"`), all images, layout assets, and scripts will resolve perfectly automatically!)*

---

## Key Apache Settings: Handling React Routing Refresh (Crucial)
Single-page applications (like React Router) handle navigating pages inside the browser dynamically. Because of this, if a user refreshes the browser while on `http://localhost/anuoluwa-babiesnest/shop`, Apache might try to search for a physical folder named `/shop` and return a **404 Not Found** error.

To solve this beautifully:
1. Create a file named `.htaccess` directly inside your `C:\xampp\htdocs\anuoluwa-babiesnest\` folder.
2. Place the following rewrite configurations inside it:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /anuoluwa-babiesnest/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /anuoluwa-babiesnest/index.html [L]
</IfModule>
```

3. Ensure `mod_rewrite` is enabled in your Apache `httpd.conf` file (it is enabled by default in most XAMPP installations). This will redirect any direct page reloads back to `index.html` seamlessly!
