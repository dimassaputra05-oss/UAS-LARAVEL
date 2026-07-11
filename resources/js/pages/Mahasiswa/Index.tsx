import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Mahasiswa = {
    id: number;
    nim: string;
    nama: string;
    jurusan: string;
    angkatan: number;
};

interface Props {
    mahasiswas: {
        data: Mahasiswa[];

        current_page: number;
        last_page: number;

        prev_page_url: string | null;
        next_page_url: string | null;
    };

    totalMahasiswa: number;

    filters: {
        search: string;
    };
}

export default function Index({
    mahasiswas,
    totalMahasiswa,
    filters,
}: Props) {

    const [search, setSearch] = useState(filters.search ?? "");

    const flash = (usePage().props as any).flash ?? {};

    const handleDelete = (id: number) => {
    router.delete(`/mahasiswa/${id}`);
};

    return (
        <div style={{ padding: "20px" }}>

            {flash.success && (
                <div
                    style={{
                        background: "#d1fae5",
                        color: "#065f46",
                        padding: "10px",
                        borderRadius: "6px",
                        marginBottom: "15px",
                    }}
                >
                    {flash.success}
                </div>
            )}

            <div
                style={{
                    background: "#FF6B6B",
                    border: "4px solid black",
                    borderRadius: "20px",
                    padding: "30px",
                    marginBottom: "30px",
                    boxShadow: "8px 8px black",
                }}
            >
                <h1
                    style={{
                        fontSize: "40px",
                        fontWeight: "900",
                    }}
                >
                    📚 Data Mahasiswa
                </h1>

                <p
                    style={{
                        marginTop: "10px",
                        fontSize: "18px",
                    }}
                >
                    Kelola seluruh data mahasiswa dalam satu halaman.
                </p>
            </div>

            <Link href="/mahasiswa/create">
                <Button
                    style={{
                        border: "3px solid black",
                        boxShadow: "5px 5px black",
                        marginBottom: "20px",
                        fontWeight: "bold",
                    }}
                >
                    ➕ Tambah Mahasiswa
                </Button>
            </Link>

            <div
                style={{
                    background: "#4ADE80",
                    border: "3px solid black",
                    borderRadius: "15px",
                    padding: "15px",
                    width: "250px",
                    marginBottom: "20px",
                    boxShadow: "5px 5px black",
                }}
            >
                <h3>Total Mahasiswa</h3>

                <h1
                    style={{
                        fontSize: "35px",
                    }}
                >
                    {totalMahasiswa}
                </h1>
            </div>

            <Input
                placeholder="Cari berdasarkan NIM, Nama, atau Jurusan..."
                value={search}
                onChange={(e) => {
                    const value = e.target.value;

                    setSearch(value);

                    router.get(
                        "/mahasiswa",
                        {
                            search: value,
                        },
                        {
                            preserveState: true,
                            replace: true,
                        }
                    );
                }}
                style={{
                    marginBottom: "25px",
                    border: "3px solid black",
                    height: "50px",
                    fontSize: "16px",
                }}
            />

            <Table
                style={{
                    border: "4px solid black",
                    borderRadius: "20px",
                    overflow: "hidden",
                    backgroundColor: "white",
                    boxShadow: "8px 8px black",
                }}
            >

                <TableHeader
                    style={{
                        background: "#FFE66D",
                    }}
                >

                    <TableRow>

                        <TableHead>NIM</TableHead>

                        <TableHead>Nama</TableHead>

                        <TableHead>Jurusan</TableHead>

                        <TableHead>Angkatan</TableHead>

                        <TableHead>Aksi</TableHead>

                    </TableRow>

                </TableHeader>

                <TableBody>

                    {mahasiswas.data.map((mhs) => (

                        <TableRow key={mhs.id}>

                            <TableCell>
                                {mhs.nim}
                            </TableCell>

                            <TableCell>
                                {mhs.nama}
                            </TableCell>

                            <TableCell>

                                <Badge>
                                    {mhs.jurusan}
                                </Badge>

                            </TableCell>

                            <TableCell>
                                {mhs.angkatan}
                            </TableCell>

                            <TableCell>

                                <Link href={`/mahasiswa/${mhs.id}/edit`}>
                                    <Button
                                        variant="outline"
                                        style={{
                                            border: "2px solid black",
                                            boxShadow: "3px 3px black",
                                        }}
                                    >
                                        ✏ Edit
                                    </Button>
                                </Link>

                                <AlertDialog>

                                    <AlertDialogTrigger asChild>

                                        <Button
                                            variant="destructive"
                                            style={{
                                                border: "2px solid black",
                                                boxShadow: "3px 3px black",
                                            }}
                                        >
                                            🗑 Hapus
                                        </Button>

                                    </AlertDialogTrigger>

                                    <AlertDialogContent>

                                        <AlertDialogHeader>

                                            <AlertDialogTitle>
                                                Konfirmasi Hapus
                                            </AlertDialogTitle>

                                            <AlertDialogDescription>

                                                Data mahasiswa akan dihapus permanen.

                                            </AlertDialogDescription>

                                        </AlertDialogHeader>

                                        <AlertDialogFooter>

                                            <AlertDialogCancel>
                                                Batal
                                            </AlertDialogCancel>

                                            <AlertDialogAction
                                                onClick={() => handleDelete(mhs.id)}
                                            >
                                                Hapus
                                            </AlertDialogAction>

                                        </AlertDialogFooter>

                                    </AlertDialogContent>

                                </AlertDialog>

                            </TableCell>

                        </TableRow>

                    ))}

                </TableBody>

            </Table>

            <div
                style={{
                    marginTop: "20px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                }}
            >

                <Button
                    disabled={!mahasiswas.prev_page_url}
                    onClick={() =>
                        router.visit(
                            mahasiswas.prev_page_url!
                        )
                    }
                >
                    Previous
                </Button>

                <p>

                    Halaman

                    {" "}

                    {mahasiswas.current_page}

                    {" "}dari{" "}

                    {mahasiswas.last_page}

                </p>

                <Button
                    disabled={!mahasiswas.next_page_url}
                    onClick={() =>
                        router.visit(
                            mahasiswas.next_page_url!
                        )
                    }
                >
                    Next
                </Button>

            </div>

        </div>
    );
}