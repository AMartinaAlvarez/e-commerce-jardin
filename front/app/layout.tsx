import type { Metadata } from "next";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import "./globals.css"
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";


export const metadata: Metadata = {
  title: "Mi Tienda",
  description: "E-commerce con Next.js y Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-mossgreen-50 text-gray-800">
        <AuthProvider>
          <CartProvider>
          <>
          <Navbar />
        <main className="min-h-[80vh]">{children}</main>
        <Footer />
        </>
        </CartProvider>
     </AuthProvider>
      </body>
    </html>
  );
}