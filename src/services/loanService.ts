import { loans, persistLoans } from "../storage/loanStorage";
import { books, persistBooks } from "../storage/bookStorage";
import { Loan } from "../types";
import { v4 as uuidv4 } from "uuid";

export const getAllLoans = () => Array.from(loans.values());

export const createLoan = (userId: string, bookId: string) => {
    const book = books.get(bookId);
    if (!book) throw new Error("Book not found");
    if (!book.available) throw new Error("Book is not available");

    const activeLoan = Array.from(loans.values()).find(
        (loan) => loan.bookId === bookId && loan.status === "ACTIVE"
    );
    if (activeLoan) throw new Error("Book already on loan");

    const id = uuidv4();
    const newLoan: Loan = {
        id,
        userId,
        bookId,
        loanDate: new Date(),
        returnDate: null,
        status: "ACTIVE"
    };
    loans.set(id, newLoan);
    book.available = false;
    books.set(bookId, book);
    persistLoans();
    persistBooks();
    return newLoan;
};

export const returnLoan = (id: string) => {
    const loan = loans.get(id);
    if (!loan) throw new Error("Loan not found");
    if (loan.status === "RETURNED") throw new Error("Loan already returned");

    loan.status = "RETURNED";
    loan.returnDate = new Date();
    loans.set(id, loan);

    const book = books.get(loan.bookId);
    if (book) {
        book.available = true;
        books.set(book.id, book);
    }

    persistLoans();
    persistBooks();
    return loan;
};
