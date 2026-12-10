import Link from "next/link";

export default function Navbar() {
    return(
        <nav>
            <Link href="/">Dashboard</Link>
            {" | "}
            <Link href="/siswa">Data Siswa</Link>
            {" | "}
            <Link href="/tentang">Tentang</Link>
        </nav>
    );
}