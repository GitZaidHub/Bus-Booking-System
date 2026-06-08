# Bus Booking System Database

## Overview
This project contains the SQL schema for a simple **Bus Booking System**. The database is designed to manage users, buses, seat bookings, and payment information.

## Database Tables

### 1. Users
Stores information about users who use the booking system.

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | INT | Unique user ID (Primary Key) |
| name | VARCHAR(255) | User's name |
| email | VARCHAR(255) | User's email address |

### 2. Buses
Stores information about available buses.

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | INT | Unique bus ID (Primary Key) |
| busNumber | VARCHAR(50) | Bus identification number |
| totalSeats | INT | Total seats available on the bus |
| availableSeats | INT | Number of seats currently available |

### 3. Bookings
Stores seat booking details.

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | INT | Unique booking ID (Primary Key) |
| seatNumber | INT | Booked seat number |

### 4. Payments
Stores payment information.

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | INT | Unique payment ID (Primary Key) |
| amountPaid | DECIMAL(10,2) | Amount paid by the user |
| paymentStatus | VARCHAR(50) | Status of payment (Paid, Pending, Failed) |

---

## SQL Schema

```sql
CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL
);

CREATE TABLE Buses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(50) NOT NULL,
    totalSeats INT NOT NULL,
    availableSeats INT NOT NULL
);

CREATE TABLE Bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber INT NOT NULL
);

CREATE TABLE Payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid DECIMAL(10,2) NOT NULL,
    paymentStatus VARCHAR(50) NOT NULL
);
```

---

## Features

- User information management
- Bus inventory and seat tracking
- Seat booking records
- Payment status management
- Auto-incrementing primary keys
- Simple and scalable database structure

---

## Technologies Used

- SQL
- MySQL

---

## Setup Instructions

1. Create a new database:

```sql
CREATE DATABASE BusBookingSystem;
```

2. Select the database:

```sql
USE BusBookingSystem;
```

3. Run the SQL schema to create all tables.

4. Verify table creation:

```sql
SHOW TABLES;
```

---

## Future Enhancements

- Add foreign key relationships
- Link bookings with users and buses
- Link payments with bookings
- Add booking date and travel details
- Implement seat cancellation and refunds
- Add authentication and authorization

---

## Author

**Mohd Zaid**  
B.Tech Computer Science Engineering  
MERN Stack Developer | Software Development Enthusiast