import type { Metadata } from "next";
import Navbar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Manajement Data Siswa",
  description: "Website pengelolaan data siswa"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return(
    <html lang="id">
      <body>
        <Navbar />
        {children}

      </body>
    </html>
  );
}