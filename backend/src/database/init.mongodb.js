// hamf keets noois vs db
import {PrismaClient} from '../database/prisma/generated/prisma/client.js'
const prisma = new PrismaClient()

export async function connectDB() {
    try{
        await prisma.$connect()
        console.log("Monggo connected with Prisma")
    } catch(error){
        console.error("X connecttion error:", error)
        process.exit(1)
    }
} 
// ham kết thúc kết nối
export async function disconnectDB() {
    await prisma.$disconnect()
    console.log("mongoDB Disconnected")
}

// hàm prisma để thêm xoá , sữa , cập nhật 

async function createUser(name, username) {
    return await prisma.user.create({data: {name, username}})
    
}


export {prisma}