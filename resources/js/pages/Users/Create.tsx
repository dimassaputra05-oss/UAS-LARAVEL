import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@inertiajs/react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function Create() {
    
    const { data, setData, post, processing, errors } = useForm({
        
    name: "",
    email: "",
    password: "",
    role: "user",
});

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post("/users");
    };

    return (
    <div style={{ padding: "20px" }}>
        <Card>

            <CardHeader>
                <CardTitle>
                    Tambah User
                </CardTitle>
            </CardHeader>

            <CardContent>

                <form onSubmit={submit}>


                    <div style={{ marginBottom: "20px" }}>
                        <Label>Nama</Label>

                        <Input
                            value={data.name}
                            onChange={(e) =>
                                setData("name", e.target.value)
                            }
                        />

                        {errors.name && (
                            <p style={{ color: "red" }}>
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <Label>Email</Label>

                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) =>
                                setData("email", e.target.value)
                            }
                        />

                        {errors.email && (
                            <p style={{ color: "red" }}>
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <Label>Password</Label>

                        <Input
                            type="password"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                        />

                        {errors.password && (
                            <p style={{ color: "red" }}>
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <Label>Role</Label>

                        <Select
                            value={data.role}
                            onValueChange={(value) =>
                                setData("role", value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="admin">
                                    Admin
                                </SelectItem>

                                <SelectItem value="manager">
                                    Manager
                                </SelectItem>

                                <SelectItem value="user">
                                    User
                                </SelectItem>
                            </SelectContent>
                        </Select>

                        {errors.role && (
                            <p style={{ color: "red" }}>
                                {errors.role}
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={processing}
                    >
                        Simpan
                    </Button>

                    <Link href="/users">
                        <Button variant="outline">
                            Kembali
                        </Button>
                    </Link>

                     </form>

            </CardContent>

        </Card>
    </div>
);
}