import Link from "next/link";
import "../app/globals.css"

export default function Navbar() {
    return(
        <nav className="bg-white shadow-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-5">
                <h1 className="text-xl font-bold text-blue-600">Manajemen Siswa</h1>

                <div className="flex items-center gap-8">
                    <Link href="/" className="font-medium text-slate-600 transition hover:text-blue-600">Dashboard</Link>
                    {" | "}
                    <Link href="/siswa" className="font-medium text-slate-600 transition hover:text-blue-600">Data Siswa</Link>
                    {" | "}
                    <Link href="/tentang" className="font-medium text-slate-600 transition hover:text-blue-600">Tentang</Link>

                </div>
            </div>
        </nav>
    );
}