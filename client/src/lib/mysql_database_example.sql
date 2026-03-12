-- ==============================================================================
-- NCBII Portal - MySQL Database Schema Example
-- 
-- Instructions:
-- 1. If you are setting up your own MySQL server (like XAMPP, WAMP, or an online host),
--    you can copy and paste this entire code into phpMyAdmin or your MySQL console.
-- 2. This creates the database, all the necessary tables, and adds some sample data.
-- ==============================================================================

-- Create the database and use it
CREATE DATABASE IF NOT EXISTS ncbii_portal;
USE ncbii_portal;

-- --------------------------------------------------------
-- Table: users
-- Stores both students and teachers login information
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Always hash passwords in production (e.g. using password_hash() in PHP)
    role ENUM('student', 'teacher') NOT NULL,
    id_number VARCHAR(50) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --------------------------------------------------------
-- Table: student_profiles
-- Stores additional details for student accounts
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS student_profiles (
    user_id INT PRIMARY KEY,
    campus VARCHAR(100),
    college VARCHAR(100),
    course VARCHAR(100),
    learning_modality VARCHAR(50),
    curriculum VARCHAR(50),
    semester VARCHAR(50),
    photo_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- --------------------------------------------------------
-- Table: teacher_profiles
-- Stores additional details for teacher accounts
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS teacher_profiles (
    user_id INT PRIMARY KEY,
    department VARCHAR(100),
    specialization VARCHAR(100),
    office_location VARCHAR(100),
    phone_number VARCHAR(20),
    photo_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- --------------------------------------------------------
-- Table: grades
-- Connects a student to their grades
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS grades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    teacher_id INT, -- To track which teacher recorded the grade (optional)
    subject_name VARCHAR(100) NOT NULL,
    subject_code VARCHAR(20) NOT NULL,
    semester VARCHAR(50),
    final_grade DECIMAL(5,2), -- e.g., 95.50
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE SET NULL
);

-- --------------------------------------------------------
-- Table: attendance
-- Connects a student to their attendance records
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    teacher_id INT,
    subject_name VARCHAR(100) NOT NULL,
    days_present INT DEFAULT 0,
    days_total INT NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ==============================================================================
-- EXAMPLE DATA (MOCK DATA)
-- Run these inserts to populate the tables with testing data
-- ==============================================================================

-- Insert a Teacher
INSERT INTO users (name, email, password_hash, role, id_number) 
VALUES ('Prof. Maria Santos', 'teacher@ncbii.edu', 'plain_text_password_for_example', 'teacher', 'PROF-001');

-- Insert a Student
INSERT INTO users (name, email, password_hash, role, id_number) 
VALUES ('John Doe', 'john@ncbii.edu', 'student_password123', 'student', 'STU-2024-001');

-- Add profile data for the student (assuming John's ID is 2)
INSERT INTO student_profiles (user_id, campus, college, course, learning_modality)
VALUES (2, 'Main Campus', 'College of IT', 'BS Information Technology', 'Face-to-Face');

-- Add grades for the student (assuming John's ID is 2, Prof Maria is 1)
INSERT INTO grades (student_id, teacher_id, subject_name, subject_code, semester, final_grade)
VALUES 
(2, 1, 'Programming 101', 'IT-101', '1st Sem', 92.5),
(2, 1, 'Web Development', 'IT-102', '1st Sem', 88.0);

-- Add attendance for the student
INSERT INTO attendance (student_id, teacher_id, subject_name, days_present, days_total)
VALUES 
(2, 1, 'Programming 101', 18, 20),
(2, 1, 'Web Development', 20, 20);

-- ==============================================================================
-- EXAMPLE QUERIES
-- How to fetch data in your PHP code later
-- ==============================================================================

/*
-- Query 1: Log in a user
SELECT * FROM users WHERE email = 'john@ncbii.edu' AND password_hash = 'student_password123';

-- Query 2: Get all grades for a specific student (ID: 2)
SELECT subject_name, subject_code, final_grade FROM grades WHERE student_id = 2;

-- Query 3: Teacher getting a list of all students and their profiles
SELECT u.id_number, u.name, p.course 
FROM users u 
JOIN student_profiles p ON u.id = p.user_id 
WHERE u.role = 'student';
*/