// API: /api/clerk/webhook
import { db } from "~/server/db";

export const POST = async (req: Request) => {
    const { data } = await req.json()
    console.log("clerk webhook received", data)
    const emailAddress = data.email_addresses?.[0]?.email_address
    const fullName = `${data.first_name ?? ""} ${data.last_name ?? ""}`.trim();
    const id = data.id
    const imageUrl = data.image_url

    await db.user.create({
        data: {
            id: id,
            emailAddress: 'phantung06042005@gmail.com',
            fullName: fullName,
            imageUrl: imageUrl,
        }
    })

    console.log('User created')
    return new Response("Webhook received", { status: 200 })
}