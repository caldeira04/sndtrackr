"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useTranslation } from "react-i18next";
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
import { DialogClose } from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { useActionState } from "react";
import { signup } from "@/app/actions/auth";

export const registerSchema = z.object({
    username: z.string()
        .min(3, { message: "Username is too short" })
        .max(32, { message: "Username is too long" })
        .trim(),
    actualName: z.string()
        .max(128, { message: "Name is too long" })
        .trim()
        .optional(),
    email: z.string()
        .email({ message: 'Please provide a valid email' }),
    profileImage: z.instanceof(File)
        .refine((file) => file.size < 5 * 1024 * 1024, { message: "File size must be less than 5MB" })
        .optional(),
    password: z.string()
        .min(8, { message: 'Be at least 8 characters long' })
        .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
        .regex(/[0-9]/, { message: 'Contain at least one number.' })
        .regex(/[^a-zA-Z0-9]/, {
            message: 'Contain at least one special character.',
        }),
})

export type formState =
    | {
        errors?: {
            name?: string[]
            email?: string[]
            password?: string[]
        }
        message?: string
    }
    | undefined

export function RegisterDialog() {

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

    async function onSubmit(data: z.infer<typeof registerSchema>) {
        const formData = new FormData()
        formData.append('username', data.username)
        if (data.actualName) formData.append('actualName', data.actualName)
        formData.append('email', data.email)
        formData.append('password', data.password)
        if (data.profileImage) formData.append('profileImage', data.profileImage)

        const res = await signup(undefined, formData)

        console.log(res)
        if (res.errors) return toast.error(JSON.stringify(res.errors, null, 2))

        toast.success("your account has been created successfully")

    }

    const { t } = useTranslation();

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
                                    {t('login.cancel')}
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

const loginSchema = z.object({
    username: z.string()
        .min(3, { message: "Username is too short" })
        .max(32, { message: "Username is too long" }),
    password: z.string()
        .min(8, { message: "Password is too short" })
        .max(64, { message: "Password is too long" }),
})

export function LoginDialog() {
    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
        }
    })

    function onSubmit(data: z.infer<typeof loginSchema>) {
        toast("You submitted the following values", {
            description: (
                <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
                    <code className="text-white">{JSON.stringify(data, null, 2)}</code>
                </pre>
            ),
        })
    }

    const { t } = useTranslation();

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
                                        <Input {...field} type="text" placeholder={t('login.form.username')} />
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
                                        <Input {...field} type="password" placeholder={t('login.form.password')} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="link">
                                    {t('login.cancel')}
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

const editSchema = z.object({
    actualName: z.string()
        .min(3, { message: "Name is too short" })
        .max(128, { message: "Name is too long" }),
    profileImage: z.instanceof(File)
        .refine((file) => file.size < 5 * 1024 * 1024, { message: "File size must be less than 5MB" })
        .optional(),
})

export function EditDialog() {
    const form = useForm<z.infer<typeof editSchema>>({
        resolver: zodResolver(editSchema),
        defaultValues: {
            actualName: "",
            profileImage: undefined,
        }
    })

    function handleEdit(data: z.infer<typeof editSchema>) {
        toast("You submitted the following values", {
            description: (
                <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
                    <code className="text-white">{JSON.stringify(data, null, 2)}</code>
                </pre>
            ),
        })
    }

    function eraseData() {
        toast.error("data erased")
    }

    const { t } = useTranslation();

    return (
        <Dialog onOpenChange={eraseData}>
            <DialogTrigger asChild>
                <Button variant="default"
                    className="w-full"
                >
                    {t('profile.edit')}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('profile.edit')}</DialogTitle>
                    <DialogDescription hidden>{t('register.description')}</DialogDescription>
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
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="link">
                                    {t('login.cancel')}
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
