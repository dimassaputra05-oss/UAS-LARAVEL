import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    Card,
    CardHeader,
    CardContent,
    CardTitle,
} from "@/components/ui/card";

import { Link } from "@inertiajs/react";

interface Props {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
    };
}

export default function Edit({ user }: Props) {
    const { data, setData, put, processing, errors } = useForm({
    name: user.name,
    email: user.email,
    role: user.role,
});

const submit = (e: React.FormEvent) => {
    e.preventDefault();

    put(`/users/${user.id}`);
};

    return (
    <div style={{ padding: "20px" }}>
        <Card>

            <CardHeader>
                <CardTitle>
                    Edit User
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

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "20px",
                        }}
                    >
                        <Link href="/users">
                            <Button
                                type="button"
                                variant="outline"
                            >
                                Kembali
                            </Button>
                        </Link>

                        <Button
                            type="submit"
                            disabled={processing}
                        >
                            Simpan
                        </Button>
                    </div>

                </form>

            </CardContent>

        </Card>
    </div>
);
}