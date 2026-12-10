import Link from "next/link"

export default function Home() {
    return(
        <main>
            <h1>Website Manajemen Data Siswa</h1>
            <p>Selamat datang di website Manajemen Data Siswa.</p>

            <Link href="/siswa">Daftar siswa</Link>
        </main>
    )
}   