# Travlr Full Stack Web Application

## Overview

Travlr is a full stack travel booking application developed as part of Southern New Hampshire University's CS-465 Full Stack Development course. The project evolved from a server-rendered Express application into a full MEAN stack application with an Angular administrative interface, MongoDB database, RESTful API, and JWT authentication.

## Technologies Used

- Angular
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- HTML/CSS
- JSON
- JWT Authentication
- Postman
- Git/GitHub

---

# Architecture

Throughout this project, I used multiple frontend development approaches, including Express HTML templates, JavaScript, and an Angular single-page application (SPA). The Express frontend used Handlebars templates to generate pages on the server before sending them to the browser. This approach was effective for displaying travel information to customers.

The Angular administrative application functioned as a single-page application. Unlike the Express site, Angular dynamically updated content without requiring full page reloads. This created a more responsive user experience and allowed administrative functions such as adding, editing, and deleting trips through reusable components and services.

MongoDB was selected as the backend database because it stores information as flexible JSON-like documents rather than fixed relational tables. This structure worked well with the travel data used throughout the project and integrated naturally with Node.js and Mongoose.

---

# Functionality

JSON differs from JavaScript because it is a data format used for storing and exchanging information, while JavaScript is a programming language. Throughout this project, JSON acted as the common format connecting the frontend, backend, and MongoDB database.

As development progressed, several areas of the application were refactored to improve functionality and efficiency. Static content was replaced with dynamic data retrieved through API endpoints. Angular services and models were introduced to centralize data management and reduce duplicate code.

Reusable UI components improved consistency throughout the application while reducing development time and simplifying maintenance. Updates could be made in a single location and reflected throughout the application.

---

# Testing

API testing was performed using Postman. Multiple HTTP methods were tested, including GET, POST, PUT, and DELETE requests. These methods allowed retrieval, creation, updating, and deletion of trip data stored in MongoDB.

Endpoints represent specific URLs that provide access to application resources. Testing verified that each endpoint returned the expected results and properly interacted with the database.

As JWT authentication was added, testing became more complex because protected routes required valid authentication tokens. Requests without valid tokens were denied access, while authenticated users were able to perform administrative functions. This process demonstrated the importance of security within a full stack application.

---

# Reflection

This course significantly contributed to my professional development by providing practical experience building a complete full stack web application.

Throughout the course, I developed skills in Node.js, Express, MongoDB, Mongoose, Angular, RESTful API development, Git version control, Postman testing, and JWT authentication. I also gained valuable experience troubleshooting application issues, integrating frontend and backend technologies, and implementing secure authentication practices.

Completing this project increased my confidence as a software development student and provided a portfolio project that demonstrates my ability to work across all layers of a modern web application. These skills will help me pursue future opportunities in software engineering and full stack development.
