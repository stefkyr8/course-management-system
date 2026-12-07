Course Management Web Application

A dynamic web application developed as a university project at Aristotle University of Thessaloniki (AUTH). The platform provides a centralized environment for professors and students to manage course-related activities and resources.

Technologies Used

Frontend: HTML, CSS, JavaScript

Backend: PHP

Database: Relational database 

Server-side functionality: PHP sessions, authentication and form processing

Features

User Authentication and Access Control

Login and logout functionality.

Separate user roles for professors and students.

Session-based user authentication.

Course Management

Dynamic announcements published by professors.

Homework assignments with descriptions and deadlines.

Course documents available for download.

File upload functionality for professors.

User Administration

Professor functionality for creating new student accounts.

Role-based access to administrative features.

Communication

Contact form allowing users to submit questions and messages.

Database Structure

The application uses the following main database tables:

Table

Purpose

users

Stores user accounts and roles

announcements

Stores course announcements

homeworks

Stores assignments and deadlines

documents

Stores uploaded course documents

Project Structure

The project includes separate frontend pages and PHP scripts responsible for processing user requests and interacting with the database.

Key files include:

login.html – User login interface.

index.html – Main application page.

announcements.html – Course announcements.

documents.html – Course documents.

homework.html – Homework assignments.

add_user.php – User creation.

add_homework.php – Assignment management.

add_announcement.php – Announcement management.

add_document.php – Document uploads.

login.php – Authentication processing.

logout.php – Session termination.

Deployment

The application was originally hosted on university servers at Aristotle University of Thessaloniki.

It is no longer actively hosted.

To run the application locally, a PHP-compatible web server and the required database configuration are needed.

Project Background

Developed as part of my Computer Science studies at Aristotle University of Thessaloniki.

This project provided practical experience in web development, backend programming, database management, user authentication and server-side application functionality.
