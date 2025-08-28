📝 Dynamic Form Builder (React + Tailwind)

A lightweight, modern, and responsive Form Builder built with React and Tailwind CSS.
This project allows users to:

Create custom forms dynamically.

Save forms in localStorage (no backend required).

Generate a unique sharable link for each form.

Let other users fill out the saved forms.

Switch between Light 🌞 and Dark 🌙 mode.

🚀 Features

📌 Dynamic Form Creation – Build forms with input fields, checkboxes, radio buttons, etc.

💾 LocalStorage Support – Forms are stored as JSON in the browser.

🔗 Sharable Form Links – Each created form has a unique link to share.

🎨 Modern UI – Styled with Tailwind CSS and fully responsive.

🌗 Theme Toggle – Light & Dark theme support.

📂 Project Structure
project-root/
│── src/
│   ├── components/
│   │   ├── SchemaBuilder.jsx    # UI to create forms
│   │   ├── DynamicForm.jsx      # Renders the form dynamically
│   │   ├── FileUploadPreview.jsx# (optional) File upload preview
│   │   ├── ThemeToggle.jsx      # Light/Dark theme switch
│   │   └── Theme.jsx            # Context for theme
│   │
│   ├── App.jsx                  # Main app logic
│   ├── index.css                # Tailwind CSS imports
│   └── main.jsx                 # Entry point
│
│── public/                      # Static assets
│── package.json
│── tailwind.config.js
│── postcss.config.js
│── vite.config.js
│── README.md

⚡ Installation & Setup

Clone the repository

git clone <your-repo-link>
cd project-root


Install dependencies

npm install


Run the development server

npm run dev


Open the app in your browser:
👉 http://localhost:5173

💡 How It Works

Go to the Form Builder Page.

Add fields (Text, Checkbox, Radio, Dropdown, etc.).

Save the form – it will be stored in localStorage.

A unique form link will be generated (like http://localhost:5173/form/12345).

Share this link – other users can open and fill out the form.

🎨 UI Highlights

Minimal and clean UI design.

Responsive Layout (works on mobile, tablet, and desktop).

Tailwind-based styling for fast customization.

🛠 Tech Stack

⚛️ React 18

🎨 Tailwind CSS

⚡ Vite (for fast builds)

💾 LocalStorage (no database required)