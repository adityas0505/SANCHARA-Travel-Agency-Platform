# Travel Agency Platform

A modern, full-stack travel agency web application built to handle tour package management, user bookings, and administrative operations. The project uses Next.js for a seamless frontend and backend experience, integrated with a MySQL database and Clerk authentication.

## 🌟 Features

- **User Authentication:** Secure sign-up, sign-in, and session management powered by Clerk.
- **Admin Dashboard:** A dedicated space for administrators to perform CRUD (Create, Read, Update, Delete) operations on tour packages and manage destinations.
- **User Dashboard:** A personalized hub for users to view their tour groupings, test bookings, and manage their booked packages.
- **Interactive Booking System:** Allows users to easily select and book holiday packages and destinations.
- **Responsive Design:** A beautiful and fully responsive UI built using Tailwind CSS and FontAwesome icons.
- **Integrated Full-Stack API:** Backend API routes built directly into Next.js (`pages/api`), communicating securely with a local MySQL instance.

## 🛠️ Tech Stack

- **Frontend:** Next.js (React 19), Tailwind CSS, FontAwesome
- **Backend:** Next.js API Routes (Node.js)
- **Database:** MySQL (using `mysql2/promise` for asynchronous queries)
- **Authentication:** Clerk (`@clerk/nextjs`)
- **HTTP Client:** Axios

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your machine
- A running local MySQL server
- A [Clerk](https://clerk.com/) account for authentication keys

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd travelagency
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Clerk and Database credentials:
   ```env
   DATABASE_HOST=localhost
   DATABASE_USER=root
   DATABASE_PASSWORD=root
   DATABASE_NAME=travelagency

   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
   NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
   ```

4. **Database Setup:**
   Ensure a MySQL database named `travelagency` exists and matches the credentials in your `.env.local` file. You should also ensure the required tables (like `TourPackages`, `UserBookings`, `Users`, `Destinations`, etc.) are created.

### Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application in action.

## 📂 Project Structure

- `app/` - Contains the Next.js App Router frontend logic (Home, User Dashboard, Admin Dashboard, Auth Pages, and Components).
- `pages/api/` - Contains the backend logic and REST API endpoints connected to MySQL (e.g., packages, bookings, users).
- `app/lib/db.js` - MySQL database connection utility module.
- `public/` & `app/assets/` - Static assets and images for the website.
