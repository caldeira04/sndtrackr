"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form";
import { Input } from "./ui/input";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "./ui/button";
import { passwordResetSchema, PasswordResetSchema, resetSchema } from "@/lib/validations/auth";
import { toast } from "sonner";
import { resetPassword, resetPasswordEmail } from "@/app/actions/auth";
import { getTranslation } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function PasswordResetRequest() {
    const t = getTranslation()
    const form = useForm<PasswordResetSchema>({
        resolver: zodResolver(passwordResetSchema),
        defaultValues: {
            username: "",
            email: ""
        }
    })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async function onSubmit(data: any) {
        const formData = new FormData()
        formData.append("username", data.username)
        formData.append("email", data.email)

        const res = await resetPasswordEmail(undefined, formData)

        if (!res.success) {
            toast.error(res.errors?.username)
            return
        }

        toast.success("email enviado com sucesso", {
            description: `se ${data.email} corresponder ao email cadastrado para ${data.username}, você deve receber o email em breve.`
        })
    }


    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="link" className="self-start">
                    esqueceu sua senha?
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>recuperar sua senha</DialogTitle>
                    <DialogDescription hidden>preencha o formulário para recuperar sua senha</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="text" placeholder={t('register.form.username')} />
                                    </FormControl>

                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="email" placeholder={t('register.form.email')} />
                                    </FormControl>

                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="link">
                                    cancelar
                                </Button>
                            </DialogClose>
                            <Button type="submit">
                                enviar
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

interface PasswordResetProps {
    token: string
}

export function PasswordReset({ token }: PasswordResetProps) {

    const form = useForm({
        resolver: zodResolver(resetSchema),
        defaultValues: {
            password: "",
            verifyPassword: ""
        }
    })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async function onSubmit(data: any) {
        const formData = new FormData()

        formData.append('password', data.password)
        formData.append('verifyPassword', data.verifyPassword)

        const res = await resetPassword(undefined, formData, token)

        if (res.errors?.password) {
            toast.error(res.errors.password)
            return
        }

        if (res.errors?.user) {
            toast.error(res.errors.user)
            return
        }

        toast.success("senha redefinida com sucesso", {
            description: "redirecionando para o login"
        })
        redirect('/register')


    }

    return (
        <Card className="min-w-1/3 max-w-1/3 flex flex-col gap-4">
            <CardHeader>
                <CardTitle>redefina sua senha</CardTitle>
                <CardDescription hidden>preencha o formulário para redefinir sua senha</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="password" placeholder="insira a nova senha" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="verifyPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="password" placeholder="confirme a senha" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="w-full flex justify-between">
                            <Button variant="link">
                                <Link href="/">
                                    voltar ao início
                                </Link>
                            </Button>
                            <Button
                                className="self-end"
                                type="submit">redefinir senha</Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>

    )
}
