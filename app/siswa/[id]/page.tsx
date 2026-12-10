import { Suspense } from "react";
import siswa from "@/data/siswa";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props ={
    params: Promise<{id: string;}>;
};

export default function Page({params}: Props) {
    return(
        <main>
            <h1>Detail Siswa</h1>

            
            <Suspense fallback={<p>Memuat detail siswa...</p>}>
                <DetailSiswa params={params}/>
            </Suspense>
        </main>
    );
}

async function DetailSiswa({params}: Props) {
    const {id} = await params;

    const detail = siswa.find(
        (item) => item.id === Number(id)
    );
    if (!detail) {
        notFound();
    }

    return(
        <>
            <p>ID : {detail.id}</p>
            <p>Nama : {detail.nama}</p>
            <p>Kelas : {detail.kelas}</p>
            <p>Jurusan : {detail.jurusan}</p>
            <p>Alamat : {detail.alamat}</p>
            <p>Email : {detail.email}</p>
            <p>Umur : {detail.umur}</p>
            <p>JenisKelamin : {detail.jenisKelamin}</p>
            <p>Status : {detail.status}</p>

            <Link href="/siswa">Kembali</Link>
        </>
    )
}