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

type Mahasiswa = {
    id: number;
    nim: string;
    nama: string;
    jurusan: string;
    angkatan: number;
};

interface Props {
    mahasiswa: Mahasiswa;
}

export default function Edit({ mahasiswa }: Props) {

    const { data, setData, put, processing, errors } = useForm({

        nim: mahasiswa.nim,

        nama: mahasiswa.nama,

        jurusan: mahasiswa.jurusan,

        angkatan: mahasiswa.angkatan.toString(),

    });

    const submit = (e: React.FormEvent) => {

        e.preventDefault();

        put(`/mahasiswa/${mahasiswa.id}`);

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
                    background: "#60A5FA",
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
                    }}
                >
                    ✏ Edit Mahasiswa
                </h1>

                <p
                    style={{
                        fontSize: "18px",
                        marginTop: "10px",
                    }}
                >
                    Perbarui data mahasiswa.
                </p>

            </div>

            {/* FORM */}

            <Card
                style={{
                    border: "4px solid black",
                    borderRadius: "20px",
                    boxShadow: "8px 8px black",
                }}
            >

                <CardHeader
                    style={{
                        borderBottom: "3px solid black",
                    }}
                >

                    <CardTitle
                        style={{
                            fontSize: "28px",
                            fontWeight: "900",
                        }}
                    >
                        Form Edit Mahasiswa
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

                            <Label>NIM</Label>

                            <Input
                                value={data.nim}
                                onChange={(e)=>
                                    setData("nim", e.target.value)
                                }
                            />

                            {errors.nim &&
                                <p style={{color:"red"}}>
                                    {errors.nim}
                                </p>
                            }

                        </div>

                        {/* Nama */}

                        <div>

                            <Label>Nama</Label>

                            <Input
                                value={data.nama}
                                onChange={(e)=>
                                    setData("nama", e.target.value)
                                }
                            />

                            {errors.nama &&
                                <p style={{color:"red"}}>
                                    {errors.nama}
                                </p>
                            }

                        </div>

                        {/* Jurusan */}

                        <div>

                            <Label>Jurusan</Label>

                            <Input
                                value={data.jurusan}
                                onChange={(e)=>
                                    setData("jurusan", e.target.value)
                                }
                            />

                            {errors.jurusan &&
                                <p style={{color:"red"}}>
                                    {errors.jurusan}
                                </p>
                            }

                        </div>

                        {/* Angkatan */}

                        <div>

                            <Label>Angkatan</Label>

                            <Input
                                type="number"
                                value={data.angkatan}
                                onChange={(e)=>
                                    setData("angkatan", e.target.value)
                                }
                            />

                            {errors.angkatan &&
                                <p style={{color:"red"}}>
                                    {errors.angkatan}
                                </p>
                            }

                        </div>

                        <div
                            style={{
                                display:"flex",
                                gap:"15px",
                            }}
                        >

                            <Button
                                type="submit"
                                disabled={processing}
                                style={{
                                    border:"3px solid black",
                                    boxShadow:"5px 5px black",
                                }}
                            >
                                💾 Update
                            </Button>

                            <Link href="/mahasiswa">

                                <Button
                                    type="button"
                                    variant="outline"
                                    style={{
                                        border:"3px solid black",
                                        boxShadow:"5px 5px black",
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