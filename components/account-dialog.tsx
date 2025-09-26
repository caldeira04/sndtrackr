"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogClose,
    DialogTrigger,
} from "@/components/ui/dialog"
import { getTranslation } from "@/lib/i18n/server";
import { Button } from "./ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form";
import { Input } from "./ui/input";
import { toast } from "sonner";
import { login, signup } from "@/app/actions/auth";
import { registerSchema, loginSchema } from "@/lib/validations/auth";
import { editSchema } from "@/lib/validations/user";
import { Textarea } from "./ui/textarea";
import { editUser } from "@/app/actions/users";
import { redirect } from "next/navigation";
import PasswordReset from "./password-reset";


export function RegisterDialog() {
    const t = getTranslation();

    const form = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            actualName: "",
            email: "",
            password: "",
            profileImage: undefined,
        }
    })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async function onSubmit(data: any) {
        const formData = new FormData()
        formData.append("username", data.username)
        if (data.actualName) formData.append("actualName", data.actualName)
        formData.append("email", data.email)
        formData.append("password", data.password)
        if (data.profileImage) formData.append("profileImage", data.profileImage)

        const res = await signup(undefined, formData)

        if (!res.success) {
            toast.error(JSON.stringify(res.errors, null, 2))
            return
        }

        toast.success(t('register.success'))
        redirect('/profile')
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="default"
                    className="mb-4 h-12 w-full"
                >
                    {t('landing.getStarted')}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('register.title')}</DialogTitle>
                    <DialogDescription hidden>{t('register.description')}</DialogDescription>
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
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="actualName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="text" placeholder={t('register.form.actualName')} />
                                    </FormControl>
                                    <FormMessage />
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
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="profileImage"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="file"
                                                accept="image/*"
                                                placeholder={t('register.form.profileImage')}
                                                onChange={(e) => field.onChange(e.target.files?.[0])}
                                                onBlur={field.onBlur}
                                                name={field.name}
                                                ref={field.ref}
                                            />
                                            {field.value && (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={URL.createObjectURL(field.value)}
                                                    alt="Upload Preview"
                                                    className="h-8 w-8 rounded-full"
                                                />
                                            )}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="password" placeholder={t('register.form.password')} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="link">
                                    {t('cancel')}
                                </Button>
                            </DialogClose>
                            <Button type="submit" variant="default">
                                {t('login.submit')}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

export function LoginDialog() {
    const t = getTranslation();

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
        }
    })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async function onSubmit(data: any) {

        const formData = new FormData()
        formData.append("username", data.username)
        formData.append("password", data.password)


        const res = await login(undefined, formData)
        if (!res.success) {
            toast.error(res.errors?.password)
            return
        }
        toast.success(t('login.success'))
        redirect(`/feed/`)
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="link"
                >
                    {t('login.title')}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('login.title')}</DialogTitle>
                    <DialogDescription hidden>{t('login.description')}</DialogDescription>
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
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="password" placeholder={t('register.form.password')} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="w-full flex gap-4 justify-between items-center">
                            <PasswordReset />
                            <DialogFooter>
                                <div className="self-end">
                                    <DialogClose asChild>
                                        <Button variant="link">
                                            {t('cancel')}
                                        </Button>
                                    </DialogClose>
                                    <Button type="submit" variant="default">
                                        {t('login.submit')}
                                    </Button>
                                </div>
                            </DialogFooter>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

interface EditDialogProps {
    actualName: string | null
    bio: string
}

export function EditDialog({
    actualName,
    bio
}: EditDialogProps) {
    const t = getTranslation();

    const form = useForm<z.infer<typeof editSchema>>({
        resolver: zodResolver(editSchema),
        defaultValues: {
            actualName: actualName || "",
            profileImage: undefined,
            bio: bio || ""
        }
    })

    async function handleEdit(data: z.infer<typeof editSchema>) {
        const formData = new FormData()
        if (data.actualName) formData.append("actualName", data.actualName)
        if (data.profileImage) formData.append("profileImage", data.profileImage)
        if (data.bio) formData.append("bio", data.bio)

        const res = await editUser(formData)

        if (!res.success) {
            toast.error(JSON.stringify(res.errors, null, 2))
            return
        }

        toast.success(t('edit.success'))
        redirect('/profile')
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="default"
                    className="w-full"
                >
                    {t('edit.title')}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('edit.title')}</DialogTitle>
                    <DialogDescription hidden>{t('edit.description')}</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleEdit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="actualName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input {...field} type="text" placeholder={t('register.form.actualName')} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="profileImage"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="file"
                                                accept="image/*"
                                                placeholder={t('register.form.profileImage')}
                                                onChange={(e) => field.onChange(e.target.files?.[0])}
                                                onBlur={field.onBlur}
                                                name={field.name}
                                                ref={field.ref}
                                            />
                                            {field.value && (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={URL.createObjectURL(field.value)}
                                                    alt="Upload Preview"
                                                    className="h-8 w-8 rounded-full"
                                                />
                                            )}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Textarea {...field} placeholder={t('edit.bio')} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="link">
                                    {t('cancel')}
                                </Button>
                            </DialogClose>
                            <Button type="submit" variant="default">
                                {t('edit.submit')}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
