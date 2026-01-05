# Cineverse API

# Project Overview

Cineverse API is a backend REST API built using NestJS.  
This project is created as part of an academic backend development assignment.

The API allows users to manage movies, actors, genres, and reviews.  
It also demonstrates authentication, authorization, and database relationships.

# Features

User signup and login  
JWT based authentication  
Role based access control (admin and user)  
Movies management  
Actors management  
Genres management  
Reviews linked to movies and users  
Swagger API documentation  

# Tech Stack

Framework: NestJS  
Language: TypeScript  
Database: PostgreSQL  
ORM: TypeORM  
Authentication: JWT  
Password hashing: bcrypt  
API Documentation: Swagger  

# Project Structure

src/
├── auth
├── users
├── movies
├── actors
├── genres
├── reviews
├── common
├── app.module.ts
└── main.ts

Each module contains controller, service, entity, and DTO files.

# How To Run The Project

# Step 1: Install Dependencies

npm install

# Step 2: Environment Variables

Create a .env file in the root directory with the following values:

DATABASE_HOST=localhost  
DATABASE_PORT=5432  
DATABASE_USER=postgres  
DATABASE_PASSWORD=your_password  
DATABASE_NAME=cineverse  

JWT_SECRET=secret123  
JWT_EXPIRES_IN=1h  

# Step 3: Create Database

Create the PostgreSQL database manually:

CREATE DATABASE cineverse;

# Step 4: Start The Server

npm run start

If everything is correct, you will see:

Nest application successfully started

# Swagger Documentation

Swagger UI is available at:

http://localhost:3000/api

Swagger can be used to test all API endpoints.

# Authentication

Users must log in to access protected routes.

JWT token must be sent in request headers:

Authorization: Bearer YOUR_JWT_TOKEN

# Role Based Access Control

Admin users can:  
Create movies  
Create actors  
Create genres  

Normal users can:  
View movies  
Create reviews  

# Example API Requests

# Signup

POST /auth/signup

{
  "email": "user@test.com",
  "password": "password123"
}

# Login

POST /auth/login

{
  "email": "user@test.com",
  "password": "password123"
}

# Create Movie (Admin Only)

POST /movies

{
  "title": "Inception",
  "description": "Dream movie",
  "releaseDate": "2010"
}

# Create Review

POST /reviews

{
  "rating": 5,
  "comment": "Amazing movie",
  "movieId": 1
}

# Seed Data

The database contains seeded data including:

20+ movies  
15+ actors  
10+ genres  
Reviews linked to movies and users  

Seed data was inserted using SQL bulk queries.

# Notes

All POST routes are protected using JWT authentication  
GET routes are public  
Proper HTTP status codes are used  
Clean modular architecture is followed  

# Developer

Aakash Gupta
