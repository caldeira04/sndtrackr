import { PrismaClient } from "@/generated/prisma"
import fs from "fs"

const prisma = new PrismaClient()

async function main() {
    try {
        const all = {
            users: await prisma.user.findMany(),
            posts: await prisma.post.findMany()
        }

        console.log(all)
        fs.writeFileSync("data.json", JSON.stringify(all, null, 2))
    } catch (e) {
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
