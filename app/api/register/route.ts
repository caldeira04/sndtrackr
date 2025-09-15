import { signup } from "@/app/actions/auth"

export async function POST(req: Request) {
    const formData = await req.formData()
    const result = await signup(undefined, formData)
    return new Response(JSON.stringify(result), {
        status: 200,
    })
}
