# REST API with Express and Sequelize

## Project Overview

This project is a RESTful API built as part of the Treehouse Full Stack JavaScript Techdegree. The API allows users to manage courses in a school database by creating, retrieving, updating, and deleting course information.

The application implements user authentication, password hashing, data validation, and relational database management using Sequelize and SQLite.


## Technologies Used

- JavaScript

- Node.js

- Express.js

- Sequelize ORM

- SQLite

- bcryptjs

- Basic Authentication

- Postman

## Features

- Create and retrieve user accounts.

- Retrieve all courses or an individual course.

- Create, update, and delete courses.

- Authenticate users using HTTP Basic Authentication.

- Securely hash passwords before storing them in the database.

- Validate required user and course information.

- Validate email addresses and prevent duplicate accounts.

- Handle errors with appropriate HTTP status codes.

- Establish one-to-many relationships between users and courses.

- Exclude passwords from API responses.

## Installation and Setup

1. Clone the repository.

2. Navigate to the project's root directory.

3. Install the required dependencies:

  ```bash
  npm install
  ```

4. Initialize and seed the SQLite database:

  ```bash
  npm run seed
  ```

5. Start the application:

  ```bash
  npm start
  ```

6. Open your browser and navigate to:

  ```bash
  http://localhost:5000
  ```


## Database Relationships

#### The application uses two Sequelize models:

- **User**: Stores account information, including first name, last name, email address, and hashed password.

- **Course**: Stores course information, including title, description, estimated completion time, materials needed, and the associated user ID.

A user can have many courses, while each course belongs to one user.

### Authentication and Security

- Protected routes require HTTP Basic Authentication. Passwords are hashed using bcryptjs before being stored in the database.

- Authentication middleware verifies user credentials and returns a 401 Unauthorized response when authentication fails.

- Course ownership authorization is outside the scope of this implementation. Authenticated users can update or delete courses regardless of ownership.

### Testing

**The API was tested using Postman to verify:**

- Successful user creation and retrieval.

- Course CRUD operations.

- Required field validation.

- Duplicate email handling.

- Invalid email validation.

- Missing and incorrect authentication credentials.

- Appropriate HTTP status codes and response bodies.

- All 16 selected Postman collection requests passed, along with an additional incorrect-password authentication test.
