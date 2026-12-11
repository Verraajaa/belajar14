"use client";

import siswa from "@/data/siswa";
import { useState } from "react";
import Link from "next/link";
import "../globals.css"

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
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="mx-auto max-w-6xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">Data Siswa</h1>

                    <p className="mt-2 text-slate-500">kelola dan lihat seluruh  informasi siswa</p>
                </div>

                <div className="mb-8 rounded-xl bg-white
                p-6 shadow-md">
                    <h2 className="mb-4 text-lg font-semibold text-slate-800">Cari dan Filter Siswa</h2>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama siswa..." className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-blue-100"/>

                        <select value={kelas} onChange={(e) => setKelas(e.target.value)} className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                            <option value="">Semua Kelas</option>
                            <option value="X">X</option>
                            <option value="XI">XI</option>
                            <option value="XII">XII</option>
                        </select>

                        <select value={jurusan} onChange={(e) => setJurusan(e.target.value)} className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                            <option value="">Semua Jurusan</option>
                            <option value="RPL">RPL</option>
                            <option value="TKJ">TKJ</option>
                        </select>
                    </div>
                </div>

                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-800">Daftar Siswa</h2>
                    <p className="text-sm text-slate-500">Hasil: {filteredSiswa.length} siswa</p>
                </div>

                {filteredSiswa.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filteredSiswa.map((item) => (
                            <div key={item.id} className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1">
                                <h2>{item.nama}</h2>
                                <p>Kelas : {item.kelas}</p>
                                <p>Jurusan : {item.jurusan}</p>
                                <p>Status : {item.status}</p>

                                <Link href={`/siswa/${item.id}`}>Detail</Link>
                                <hr />
                                <hr />
                            </div>
                        ))}
                    </div>
            ): (
                <p>Data tidak di temukan</p>
            )}
            </div>
        </main>
    );
}