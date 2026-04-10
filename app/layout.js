import "./globals.css";
import "./Home.css";
import Navbar from "./components/Navbar";
import SyncUser from "./components/SyncUser";

import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
      </head>
      <body>
        <ClerkProvider>
          <SyncUser />
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
