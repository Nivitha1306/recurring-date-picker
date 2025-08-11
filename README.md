
# 🗓 Recurring Date Picker

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-blue?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen)]()
[![Vercel Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)

A reusable **Recurring Date Picker** component built with **Next.js**, **Tailwind CSS**, and **React Context API**.  
It allows users to set daily, weekly, monthly, and yearly recurrences, with features like RRULE export/import, persistence, calendar preview, and dark mode.

---

## ✨ Features
- 📅 **Daily, Weekly, Monthly, Yearly** recurrence options
- 🔄 **Custom recurrence patterns**
- 📆 **Visual month calendar** highlighting occurrences
- 📜 **RRULE export/import** support (via `rrule` package)
- 💾 **LocalStorage persistence**
- 🌙 **Dark/Light mode toggle**
- ♿ **Accessibility-friendly** (ARIA labels, keyboard navigation)
- 🚀 Built with **Next.js 15** and **React 19**

---

## 📂 Project Structure
recurring-date-picker/
│── app/ # Next.js App Router pages
│── components/ # Reusable components
│ ├── RecurrenceForm.jsx
│ ├── CalendarPreview.jsx
│ ├── ThemeToggle.jsx
│── context/ # React Context for global state
│── styles/ # Tailwind CSS styles
│── utils/ # Helper functions (RRULE, date utils)
│── package.json
│── README.md

yaml

## 🚀 Installation & Setup

### 1️⃣ Clone the Repository
```bash

git clone https://github.com/YOUR_USERNAME/recurring-date-picker.git
cd recurring-date-picker

2️⃣ Install Dependencies

npm install

3️⃣ Run Development Server

npm run dev


App will run at:

➡ http://localhost:3000


🛠 Technologies Used

.Next.js 15

.React 19

.Tailwind CSS

.date-fns

.rrule

.React Context API

📜 Usage

.Select a start date.

.Choose recurrence type (Daily, Weekly, Monthly, Yearly).

.Customize:

-Interval (e.g., every 2 weeks)

-Days of the week (for weekly)

-End date or number of occurrences

.View highlighted occurrences in the calendar preview.

.Export the recurrence as RRULE or import one to edit.

.Toggle Dark Mode for a better viewing experience.

🌓 Dark Mode
.Click the Dark Mode Toggle button in the header to switch between themes.

💾 Persistence
.All recurrence settings are saved to localStorage and restored automatically on page reload.

🧪 Testing
Run the test suite with:

npm run test

📦 Deployment
Deploy easily using Vercel:

-Push your repo to GitHub.

-Go to Vercel, import repo, and deploy.

📸 Screenshots
Recurrence Form

Calendar Preview

📝 License
This project is licensed under the MIT License.

👩‍💻 Author
Your Name
🔗 GitHub Profile

https://github.com/Nivitha1306/recurring-date-picker

