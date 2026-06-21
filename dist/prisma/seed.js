import { prisma } from "../src/config/prisma.js";
import { hashPassword } from "../src/utils/password.js";
async function main() {
    const adminEmail = "admin@taskflow.dev";
    const userEmail = "user@taskflow.dev";
    const adminExists = await prisma.user.findUnique({ where: { email: adminEmail } });
    if (!adminExists) {
        await prisma.user.create({
            data: {
                email: adminEmail,
                name: "Admin",
                role: "ADMIN",
                passwordHash: await hashPassword("AdminPass123!"),
            },
        });
        console.log("Seeded admin:", adminEmail, "password: AdminPass123!");
    }
    const userExists = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!userExists) {
        await prisma.user.create({
            data: {
                email: userEmail,
                name: "Demo User",
                role: "USER",
                passwordHash: await hashPassword("UserPass123!"),
            },
        });
        console.log("Seeded user:", userEmail, "password: UserPass123!");
    }
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
