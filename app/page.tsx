import Link from "next/link"
import "./globals.css"

export default function Home() {
    return(
      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mx-auto max-w-6xl">

          <header className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800">Website Manajemen Data Siswa</h1>
            <p className="mt-2 text-slate-500">Selamat datang di website Manajemen Data Siswa.</p>
          </header>

          <section className="rounded-2xl bg-blue-600 p-8 text-white shadow-lg">
            <h2 className="text-2xl font-bold">Halo, Selamat Datang!</h2>

            <p className="mt-3 text-blue-100">
              Kelola dan lihat informasi data siswa dengan mudah melalui
            website ini.
            </p>

            <Link href="/siswa" className="mt-6 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50">Lihat Daftar Siswa</Link>
          </section>
        </div>
      </main>
    );
}   