"use client";

import siswa from "@/data/siswa";
import { useState } from "react";
import Link from "next/link";

export default function SiswaPage() {
    const [search, setSearch] = useState("");
    const [kelas, setKelas] = useState("");
    const [jurusan, setJurusan] = useState("");

    const filteredSiswa = siswa.filter((item) => 
        item.nama.toLowerCase().includes(search.toLowerCase()) &&
        (kelas === "" || item.kelas === kelas) &&
        (jurusan === "" || item.jurusan === jurusan)
    );

    return(
        <main>
            <h1>Data Siswa</h1>

            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama siswa..."/>

            <br />

            <select value={kelas} onChange={(e) => setKelas(e.target.value)}>
                <option value="">Semua Kelas</option>
                <option value="X">X</option>
                <option value="XI">XI</option>
                <option value="XII">XII</option>
            </select>

            <select value={jurusan} onChange={(e) => setJurusan(e.target.value)}>
                <option value="">Semua Jurusan</option>
                <option value="RPL">RPL</option>
                <option value="TKJ">TKJ</option>
            </select>

            <h3>Hasil : {filteredSiswa.length} Siswa</h3>

            {filteredSiswa.length > 0 ? (
            filteredSiswa.map((item) => (
                <div key={item.id}>
                    <h2>{item.nama}</h2>
                    <p>Kelas : {item.kelas}</p>
                    <p>Jurusan : {item.jurusan}</p>
                    <p>Status : {item.status}</p>

                    <Link href={`/siswa/${item.id}`}>Detail</Link>
                    <hr />
                    <hr />
                </div>
            ))
        ): (
            <p>Data tidak di temukan</p>
        )}
        </main>
    );
}