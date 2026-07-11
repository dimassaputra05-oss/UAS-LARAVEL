import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";

import {
    GraduationCap,
    Users,
    BookOpen,
    CalendarRange,
} from "lucide-react";

interface Props {
    totalMahasiswa: number;
    totalJurusan: number;
    angkatanTertua: number;
    angkatanTerbaru: number;
}

export default function Dashboard({
    totalMahasiswa,
    totalJurusan,
    angkatanTertua,
    angkatanTerbaru,
}: Props) {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#FFE66D",
                padding: "40px",
            }}
        >
            <h1
                style={{
                    fontSize: "42px",
                    fontWeight: "900",
                    marginBottom: "10px",
                }}
            >
                🎓 Sistem Data Mahasiswa
            </h1>

            <p
                style={{
                    fontSize: "18px",
                    marginBottom: "40px",
                }}
            >
                Dashboard Pengelolaan Data Mahasiswa
            </p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "25px",
                }}
            >
                {/* Total Mahasiswa */}
                <div
                    style={{
                        background: "#4ADE80",
                        border: "4px solid black",
                        borderRadius: "20px",
                        padding: "25px",
                        boxShadow: "8px 8px black",
                    }}
                >
                    <Users size={45} />

                    <h2
                        style={{
                            marginTop: "20px",
                            fontWeight: "bold",
                        }}
                    >
                        Total Mahasiswa
                    </h2>

                    <h1
                        style={{
                            fontSize: "40px",
                            marginTop: "10px",
                        }}
                    >
                        {totalMahasiswa}
                    </h1>
                </div>

                {/* Total Jurusan */}
                <div
                    style={{
                        background: "#60A5FA",
                        border: "4px solid black",
                        borderRadius: "20px",
                        padding: "25px",
                        boxShadow: "8px 8px black",
                    }}
                >
                    <BookOpen size={45} />

                    <h2
                        style={{
                            marginTop: "20px",
                            fontWeight: "bold",
                        }}
                    >
                        Total Jurusan
                    </h2>

                    <h1
                        style={{
                            fontSize: "40px",
                            marginTop: "10px",
                        }}
                    >
                        {totalJurusan}
                    </h1>
                </div>

                {/* Angkatan Tertua */}
                <div
                    style={{
                        background: "#F472B6",
                        border: "4px solid black",
                        borderRadius: "20px",
                        padding: "25px",
                        boxShadow: "8px 8px black",
                    }}
                >
                    <CalendarRange size={45} />

                    <h2
                        style={{
                            marginTop: "20px",
                            fontWeight: "bold",
                        }}
                    >
                        Angkatan Tertua
                    </h2>

                    <h1
                        style={{
                            fontSize: "40px",
                            marginTop: "10px",
                        }}
                    >
                        {angkatanTertua ?? "-"}
                    </h1>
                </div>

                {/* Angkatan Terbaru */}
                <div
                    style={{
                        background: "#FB923C",
                        border: "4px solid black",
                        borderRadius: "20px",
                        padding: "25px",
                        boxShadow: "8px 8px black",
                    }}
                >
                    <GraduationCap size={45} />

                    <h2
                        style={{
                            marginTop: "20px",
                            fontWeight: "bold",
                        }}
                    >
                        Angkatan Terbaru
                    </h2>

                    <h1
                        style={{
                            fontSize: "40px",
                            marginTop: "10px",
                        }}
                    >
                        {angkatanTerbaru ?? "-"}
                    </h1>
                </div>
            </div>

            <div
                style={{
                    marginTop: "50px",
                    display: "flex",
                    gap: "15px",
                }}
            >
                <Link href="/mahasiswa">
                    <Button
                        style={{
                            height: "60px",
                            padding: "0 30px",
                            fontSize: "18px",
                            fontWeight: "bold",
                            border: "3px solid black",
                            boxShadow: "5px 5px black",
                        }}
                    >
                        Kelola Mahasiswa
                    </Button>
                </Link>

                <Link href="/mahasiswa/create">
                    <Button
                        style={{
                            height: "60px",
                            padding: "0 30px",
                            fontSize: "18px",
                            fontWeight: "bold",
                            border: "3px solid black",
                            boxShadow: "5px 5px black",
                        }}
                    >
                        Tambah Mahasiswa
                    </Button>
                </Link>
            </div>
        </div>
    );
}