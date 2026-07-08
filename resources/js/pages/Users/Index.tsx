import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Link } from "@inertiajs/react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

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

import { Input } from "@/components/ui/input";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
};

interface Props {
    users: {
        data: User[];
        current_page: number;
        last_page: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };

    totalUsers: number;

    filters: {
        search: string;
    };
}

export default function Index({
    users,
    totalUsers,
    filters,
}: Props) {
    const [search, setSearch] = useState(
    filters.search ?? ""
);

    const flash = (usePage().props as any).flash ?? {};

    const handleDelete = (userId: number) => {
    router.delete(`/users/${userId}`);
};

    return (
        <div style={{ padding: "20px" }}>
            <h1>Daftar User</h1>

            {
                flash.success && (
                    <div
                        style={{
                            backgroundColor: "#d1fae5",
                            color: "#065f46",
                            padding: "10px",
                            marginTop: "10px",
                            marginBottom: "15px",
                            borderRadius: "5px",
                        }}
                    >
                        {flash.success}
                    </div>
                )
            }

            <Link href="/users/create">
                <Button>
                    Tambah User
                </Button>
            </Link>

            <p>Total User: {totalUsers}</p>
            
             <Input
    placeholder="Cari user..."
    value={search}
    onChange={(e) => {
        const value = e.target.value;

        setSearch(value);

        router.get(
            "/users",
            {
                search: value,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    }}
/>

           <Table>
    <TableHeader>
        <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Nama</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Aksi</TableHead>
        </TableRow>
    </TableHeader>

    <TableBody>
        {users.data.map((user) => (
            <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>

                <TableCell>{user.name}</TableCell>

                <TableCell>{user.email}</TableCell>

                <TableCell>
                    <Badge>
                        {user.role}
                    </Badge>
                </TableCell>

                <TableCell>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                        }}
                    >

                        <Link href={`/users/${user.id}/edit`}>
                            <Button variant="outline">
                                Edit
                            </Button>
                        </Link>

                        <AlertDialog>

                            <AlertDialogTrigger asChild>
                                    <button
                                        style={{
                                            background: "red",
                                            color: "white",
                                            padding: "8px 15px",
                                            borderRadius: "5px",
                                        }}
                                    >
                                        Hapus
                                    </button>
                            </AlertDialogTrigger>

                            <AlertDialogContent>

                                <AlertDialogHeader>

                                    <AlertDialogTitle>
                                        Konfirmasi Hapus
                                    </AlertDialogTitle>

                                    <AlertDialogDescription>
                                        Apakah Anda yakin ingin menghapus user ini?
                                    </AlertDialogDescription>

                                </AlertDialogHeader>

                                <AlertDialogFooter>

                                    <AlertDialogCancel>
                                        Batal
                                    </AlertDialogCancel>

                                    <AlertDialogAction
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Hapus
                                    </AlertDialogAction>

                                </AlertDialogFooter>

                            </AlertDialogContent>

                        </AlertDialog>

                    </div>

                </TableCell>
            </TableRow>
                ))}
            </TableBody>
</Table>
<div style={{
        marginTop: "20px",
        display: "flex",
        gap: "10px",
        alignItems: "center",
    }}
>

    <Button
    disabled={!users.prev_page_url}
    onClick={() => router.visit(users.prev_page_url!)}
>
    Previous
</Button>

<p>
    Halaman {users.current_page} dari {users.last_page}
</p>

<Button
    disabled={!users.next_page_url}
    onClick={() => router.visit(users.next_page_url!)}
>
    Next
</Button>

</div>
        </div>
    );
}