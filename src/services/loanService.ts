import { prisma } from "../db/prisma";

export const createLoan = async (userId: string, bookId: string) => {
    const book = await prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new Error("Book not found");
    if (!book.available) throw new Error("Book not available");

    const loan = await prisma.loan.create({
        data: {
            userId,
            bookId,
            loanDate: new Date(),
            status: "ACTIVE"
        }
    });

    await prisma.book.update({
        where: { id: bookId },
        data: { available: false }
    });

    return loan;
};

export const returnLoan = async (id: string) => {
    const loan = await prisma.loan.findUnique({ where: { id } });
    if (!loan) throw new Error("Loan not found");

    await prisma.loan.update({
        where: { id },
        data: {
            status: "RETURNED",
            returnDate: new Date()
        }
    });

    await prisma.book.update({
        where: { id: loan.bookId },
        data: { available: true }
    });
};

export const getAllLoans = () => prisma.loan.findMany({
    include: {
        user: true,
        book: true
    }
});