CREATE DATABASE IF NOT EXISTS biblioteca;
USE biblioteca;

CREATE TABLE Member (
    membership_ID INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    DOB DATE,
    address VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    contact_no VARCHAR(20)
);

CREATE TABLE Book (
    book_ID INT AUTO_INCREMENT PRIMARY KEY,
    ISBN VARCHAR(20) UNIQUE,
    book_name VARCHAR(255) NOT NULL,
    author_name VARCHAR(255),
    edition VARCHAR(50),
    library_copy_no VARCHAR(50),
    price DECIMAL(10, 2)
);

CREATE TABLE Book_loan (
    loan_ID INT AUTO_INCREMENT PRIMARY KEY,
    issue_date DATE,
    due_date DATE,
    return_date DATE,
    membership_ID INT,
    FOREIGN KEY (membership_ID)
        REFERENCES Member(membership_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE Payment (
    payment_ID INT AUTO_INCREMENT PRIMARY KEY,
    payment_description VARCHAR(255),
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50),
    payment_date DATE,
    membership_ID INT,
    FOREIGN KEY (membership_ID)
        REFERENCES Member(membership_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE Loan_Detail (
    loan_ID INT,
    book_ID INT,
    PRIMARY KEY (loan_ID, book_ID),
    FOREIGN KEY (loan_ID)
        REFERENCES Book_loan(loan_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (book_ID)
        REFERENCES Book(book_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
