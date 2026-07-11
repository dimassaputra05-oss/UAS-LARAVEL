import { useForm, Link } from "@inertiajs/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nim: "",
        nama: "",
        jurusan: "",
        angkatan: "",
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/mahasiswa");
    };

    return (
        <div
            style={{
                maxWidth: "800px",
                margin: "40px auto",
                padding: "20px",
            }}
        >
            {/* HEADER */}

            <div
                style={{
                    background: "#FFD93D",
                    border: "4px solid black",
                    borderRadius: "20px",
                    padding: "25px",
                    marginBottom: "30px",
                    boxShadow: "8px 8px black",
                }}
            >
                <h1
                    style={{
                        fontSize: "38px",
                        fontWeight: "900",
                        marginBottom: "10px",
                    }}
                >
                    ➕ Tambah Mahasiswa
                </h1>

                <p
                    style={{
                        fontSize: "18px",
                        fontWeight: "500",
                    }}
                >
                    Isi data mahasiswa baru ke dalam sistem.
                </p>
            </div>

            {/* FORM */}

            <Card
                style={{
                    border: "4px solid black",
                    borderRadius: "20px",
                    boxShadow: "8px 8px black",
                    background: "#ffffff",
                }}
            >
                
                <CardHeader
                    style={{
                        borderBottom: "3px solid black",
                        background: "#F3F4F6",
                    }}
                >
                    <CardTitle
                        style={{
                            fontSize: "28px",
                            fontWeight: "900",
                        }}
                    >
                        Form Mahasiswa
                    </CardTitle>
                </CardHeader>

                <CardContent
                    style={{
                        padding: "30px",
                    }}
                >
                    <form
                        onSubmit={submit}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "25px",
                        }}
                    >
                        {/* NIM */}

                       <div>
                            <Label
                                style={{
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                }}
                            >
                                NIM
                            </Label>

                            <Input
                                value={data.nim}
                                onChange={(e) =>
                                    setData("nim", e.target.value)
                                }
                                style={{
                                    marginTop: "10px",
                                    border: "3px solid black",
                                    height: "50px",
                                    fontSize: "16px",
                                }}
                            />

                            {errors.nim && (
                                <p
                                    style={{
                                        color: "red",
                                        marginTop: "5px",
                                    }}
                                >
                                    {errors.nim}
                                </p>
                            )}
                        </div>

                        {/* Nama */}

                        <div
                            style={{
                                marginBottom: "25px",
                            }}
                        >
                            <Label
                                style={{
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                }}
                            >
                                Nama
                            </Label>

                            <Input
                                value={data.nama}
                                onChange={(e) =>
                                    setData("nama", e.target.value)
                                }
                                style={{
                                    marginTop: "10px",
                                    border: "3px solid black",
                                    height: "50px",
                                    fontSize: "16px",
                                }}
                            />

                            {errors.nama && (
                                <p
                                    style={{
                                        color: "red",
                                        marginTop: "5px",
                                    }}
                                >
                                    {errors.nama}
                                </p>
                            )}
                        </div>

                        {/* Jurusan */}

                        <div
                            style={{
                                marginBottom: "25px",
                            }}
                        >
                            <Label
                                style={{
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                }}
                            >
                                Jurusan
                            </Label>

                            <Input
                                value={data.jurusan}
                                onChange={(e) =>
                                    setData("jurusan", e.target.value)
                                }
                                style={{
                                    marginTop: "10px",
                                    border: "3px solid black",
                                    height: "50px",
                                    fontSize: "16px",
                                }}
                            />

                            {errors.jurusan && (
                                <p
                                    style={{
                                        color: "red",
                                        marginTop: "5px",
                                    }}
                                >
                                    {errors.jurusan}
                                </p>
                            )}
                        </div>

                        {/* Angkatan */}

                        <div
                            style={{
                                marginBottom: "30px",
                            }}
                        >
                            <Label
                                style={{
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                }}
                            >
                                Angkatan
                            </Label>

                            <Input
                                type="number"
                                value={data.angkatan}
                                onChange={(e) =>
                                    setData("angkatan", e.target.value)
                                }
                                style={{
                                    marginTop: "10px",
                                    border: "3px solid black",
                                    height: "50px",
                                    fontSize: "16px",
                                }}
                            />

                            {errors.angkatan && (
                                <p
                                    style={{
                                        color: "red",
                                        marginTop: "5px",
                                    }}
                                >
                                    {errors.angkatan}
                                </p>
                            )}
                        </div>

                        {/* BUTTON */}

                        <div
                            style={{
                                display: "flex",
                                gap: "15px",
                            }}
                        >
                            <Button
                                type="submit"
                                disabled={processing}
                                style={{
                                    border: "3px solid black",
                                    boxShadow: "5px 5px black",
                                    fontWeight: "bold",
                                    padding: "24px",
                                }}
                            >
                                💾 Simpan
                            </Button>

                            <Link href="/mahasiswa">
                                <Button
                                    type="button"
                                    variant="outline"
                                    style={{
                                        border: "3px solid black",
                                        boxShadow: "5px 5px black",
                                        fontWeight: "bold",
                                        padding: "24px",
                                    }}
                                >
                                    ← Kembali
                                </Button>
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}