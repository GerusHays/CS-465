# CS 465 Full Stack Development – Travlr Getaways

## Project Overview

Travlr Getaways is a full stack web application that I developed throughout CS 465. The application provides both a public-facing travel website and an administrative single-page application (SPA). The public side allows customers to view travel information and available trips, while the administrative side allows an authenticated user to manage trip information.

The project uses the MEAN stack and includes MongoDB, Express, Angular, and Node.js. Throughout the course, I gradually refactored the application from a basic website into a full stack application with a REST API, database integration, reusable Angular components, CRUD functionality, and secure authentication.

## Architecture

### Frontend Development

Throughout this project, I worked with several different approaches to frontend development, including Express HTML templates, JavaScript, and an Angular SPA.

The customer-facing portion of Travlr uses Express to serve traditional webpages. With this approach, the server handles requests and sends rendered content back to the browser. JavaScript adds functionality to these pages, but navigation still follows a more traditional request-and-response model.

The administrative side uses Angular to create a single-page application. The SPA provides a more interactive experience because Angular can update portions of the page without requiring the browser to completely reload the website. I used Angular components for features such as displaying individual trips, listing trips, logging in, adding trips, and editing existing trips.

The Angular application also separates responsibilities between components and services. Components control what the user sees and interacts with, while services handle functionality such as communicating with the API and managing authentication. This made the administrative side more modular than the traditional Express frontend.

One of the biggest differences I noticed was that the SPA behaves more like a complete application running inside the browser. For example, after an administrator logs in, Angular can change the available controls and allow the user to add or edit trips without leaving the application.

### Backend and MongoDB

The backend uses Node.js and Express along with MongoDB and Mongoose. Express provides the API endpoints used by the Angular frontend, while Mongoose provides the connection between the application and MongoDB.

A NoSQL MongoDB database worked well for this project because the trip information can naturally be represented as JSON-like documents. Instead of requiring the data to fit into multiple related tables, each trip can be stored as a document containing information such as the trip code, name, resort, length, start date, price, image, and description.

MongoDB also works well with the rest of the MEAN stack because data can move between MongoDB, Express, and Angular in a format that closely resembles JSON. This made it easier to retrieve trip information through the API and display it in the Angular application.

## Functionality

### JavaScript and JSON

JavaScript is a programming language that is used to create application logic and interactive functionality. JSON, or JavaScript Object Notation, is a data format used to organize and exchange information. Even though JSON looks similar to a JavaScript object, JSON is primarily used to represent and transfer data rather than execute application logic.

JSON helped connect the frontend and backend portions of Travlr. For example, when the Angular SPA requests the list of trips, the Express API retrieves the information from MongoDB and returns the trip data in JSON format. Angular can then use that information to populate the trip components displayed to the administrator.

The same process works in the other direction. When an administrator edits a trip, Angular sends the updated information through the API, and the backend uses that information to update the appropriate MongoDB document.

### Refactoring and Reusable Components

A major part of this project involved refactoring the application as new functionality was introduced. One example was moving trip information away from static content and into MongoDB. Instead of manually maintaining trip information in the frontend, the application retrieves the data through the API.

The Angular SPA was also broken into reusable components. Instead of creating the HTML for every trip individually, a reusable trip card component can receive trip information and display it using the same layout. This reduces duplicated code and makes changes easier because the component only needs to be updated in one location.

I also used services to separate API communication from the UI components. The trip data service handles communication with the trip API, while the authentication service manages login information and JSON Web Tokens. Separating this functionality makes the application easier to maintain and keeps individual components from becoming unnecessarily complicated.

During the final portion of the project, I also refactored the frontend and backend to support authentication. The administrative controls are only displayed when a user is authenticated, and protected API requests include a valid token.

## Testing

Testing the API helped me understand how the frontend, backend, database, and security layers work together.

The API uses HTTP methods to perform different operations. GET requests retrieve information, POST requests create information, PUT requests update existing information, and DELETE requests remove information. An endpoint identifies the specific location where one of these requests is sent. For example, the trips API provides endpoints that the Angular application uses to retrieve or modify trip data.

I used Postman to test the API separately from the frontend. This was useful because it allowed me to determine whether a problem was occurring in Angular or in the Express API.

For the authentication portion of the project, I tested the registration endpoint and confirmed that a new user could be created and a JSON Web Token (JWT) was returned. I then tested the login endpoint using the registered credentials and verified that a valid JWT was returned after successful authentication.

I also tested the protected administrative endpoints. A PUT request attempting to modify a trip without an authorization token returned a `401 Unauthorized` response. I then supplied an invalid Bearer token and received another `401 Unauthorized` response because token validation failed. These tests confirmed that simply accessing the API endpoint is not enough to modify administrative data and that the server validates the authentication token.

Finally, I tested the application through the Angular frontend. When logged out, the administrative Add and Edit controls are hidden. After logging in with a valid account, these controls become available. I tested retrieving trip information and editing trip data to verify that the SPA could communicate with the API using GET and PUT requests and that changes were stored in MongoDB.

Adding authentication made API testing more complicated because there was now another layer between the client and the requested resource. Instead of only determining whether an endpoint and HTTP method were correct, I also had to determine whether the request required authentication and whether a valid JWT was being provided.

## Reflection

This course helped me better understand how the different pieces of a full stack application actually work together. Before completing Travlr, I had worked with several of these technologies individually, but building the application throughout the course made the relationship between the frontend, API, server, and database much clearer.

One of the most useful things I learned was how an API acts as the connection between the frontend and backend. The Angular application does not need to directly understand how MongoDB works. Instead, it communicates with Express through defined API endpoints, and the backend handles the database operations.

I also gained more experience working with Angular and component-based development. Building reusable components and services showed me why separating functionality becomes increasingly important as an application gets larger.

The security portion of the project was also valuable. Implementing login authentication, password hashing, JSON Web Tokens, protected API endpoints, and testing through Postman gave me a better understanding of how authentication works beyond simply having a username and password form on a webpage. Seeing an unauthorized API request actually return a `401 Unauthorized` response helped connect the frontend login process with the security being enforced on the backend.

Overall, this project gave me more hands-on experience with JavaScript, TypeScript, Angular, Express, Node.js, MongoDB, Mongoose, REST APIs, CRUD operations, JSON, authentication, Git, and API testing. These are skills that are directly applicable to software engineering and full stack development. The project also gave me a much better understanding of how to troubleshoot an application across multiple layers instead of only looking at one piece of code when something does not work.

## Technologies Used

- Angular
- TypeScript
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML/CSS
- REST API
- JSON
- JSON Web Tokens (JWT)
- Passport
- Postman
- Git and GitHub
