import { Head, useForm } from "@inertiajs/react";
import { LoaderCircle } from "lucide-react";
import { FormEventHandler } from "react";

import AuthLayout from "@/layouts/auth-layout";

import InputError from "@/components/input-error";
import TextLink from "@/components/text-link";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({
    status,
    canResetPassword,
}: LoginProps) {

    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <AuthLayout
            title="🎓 Mahasiswa Fakultas Teknik"
            description="Silakan login untuk mengelola data mahasiswa."
        >
            <Head title="Login" />

            {status && (
                <div className="mb-4 rounded-xl border-2 border-green-700 bg-green-200 p-3 text-center font-semibold">
                    {status}
                </div>
            )}

            <form
                onSubmit={submit}
                className="space-y-6 rounded-3xl border-4 border-black bg-yellow-200 p-8 shadow-[8px_8px_0_#000]"
            >
                <div>

                    <Label className="mb-2 block font-bold">
                        Email
                    </Label>

                    <Input
                        type="email"
                        value={data.email}
                        autoFocus
                        autoComplete="email"
                        placeholder="email@example.com"
                        className="border-4 border-black bg-white text-lg shadow-[4px_4px_0_#000]"
                        onChange={(e) =>
                            setData("email", e.target.value)
                        }
                    />

                    <InputError
                        message={errors.email}
                        className="mt-2"
                    />

                </div>

                <div>

                    <div className="mb-2 flex items-center justify-between">

                        <Label className="font-bold">
                            Password
                        </Label>

                        {canResetPassword && (
                            <TextLink
                                href={route("password.request")}
                                className="text-sm"
                            >
                                Forgot Password?
                            </TextLink>
                        )}

                    </div>

                    <Input
                        type="password"
                        value={data.password}
                        autoComplete="current-password"
                        placeholder="Masukkan Password"
                        className="border-4 border-black bg-white text-lg shadow-[4px_4px_0_#000]"
                        onChange={(e) =>
                            setData("password", e.target.value)
                        }
                    />

                    <InputError
                        message={errors.password}
                        className="mt-2"
                    />

                </div>

                <div className="flex items-center space-x-2">

                    <Checkbox
    checked={data.remember}
    onCheckedChange={(checked) => {
        setData("remember", Boolean(checked));
    }}
/>

                    <Label>Remember Me</Label>

                </div>

                <Button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded-xl border-4 border-black bg-red-500 py-6 text-lg font-bold text-white shadow-[6px_6px_0_#000] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                >
                    {processing && (
                        <LoaderCircle className="mr-2 h-5 w-5 animate-spin" />
                    )}

                    Login
                </Button>

                <div className="text-center text-sm">

                    Belum punya akun?

                    {" "}

                    <TextLink href={route("register")}>
                        Daftar Sekarang
                    </TextLink>

                </div>

            </form>

        </AuthLayout>
    );
}