export type Siswa = {
  id: number;
  nama: string;
  kelas: string;
  jurusan: string;
  alamat: string;
  email: string;
  umur: number;
  jenisKelamin: string;
  status: string;
};

const siswa: Siswa[] = [
  {
    id: 1,
    nama: "Andi Saputra",
    kelas: "XII",
    jurusan: "RPL",
    alamat: "Semarang",
    email: "andi@gmail.com",
    umur: 17,
    jenisKelamin: "Laki-laki",
    status: "Aktif",
  },
  {
    id: 2,
    nama: "Siti Aulia",
    kelas: "XI",
    jurusan: "TKJ",
    alamat: "Kendal",
    email: "siti@gmail.com",
    umur: 16,
    jenisKelamin: "Perempuan",
    status: "Aktif",
  },
  {
    id: 3,
    nama: "Budi Santoso",
    kelas: "XII",
    jurusan: "RPL",
    alamat: "Demak",
    email: "budi@gmail.com",
    umur: 17,
    jenisKelamin: "Laki-laki",
    status: "Tidak Aktif",
  },
  {
    id: 4,
    nama: "Dewi Lestari",
    kelas: "X",
    jurusan: "TKJ",
    alamat: "Semarang",
    email: "dewi@gmail.com",
    umur: 15,
    jenisKelamin: "Perempuan",
    status: "Aktif",
  },
  {
    id: 5,
    nama: "Rizky Pratama",
    kelas: "XI",
    jurusan: "RPL",
    alamat: "Ungaran",
    email: "rizky@gmail.com",
    umur: 16,
    jenisKelamin: "Laki-laki",
    status: "Aktif",
  },
];

export default siswa;
