# AI-ChatBot
The AI Chatbot Assistant is a smart web-based application developed using HTML, CSS, JavaScript, and Java Spring Boot that enables users to interact with an AI-powered chatbot in real time.

✨ Features

Real-Time Chat: Users can send and receive messages instantly through the chatbot interface.
AI-Based Responses: The chatbot provides automated intelligent responses based on user input.
User-Friendly Interface: Simple and responsive chat design for better user experience.
Frontend and Backend Integration: Connected frontend (HTML, CSS, JavaScript) with Java Spring Boot backend using REST APIs.
Responsive Design: Works smoothly on desktop, laptop, tablet, and mobile devices.
REST API Communication: Uses HTTP requests to transfer messages between client and server.


🚀 Setup & Installation

    Required Tools
Java JDK 17 or above
Maven
VS Code or IntelliJ IDEA
Web Browser (Chrome recommended)


Step 1: Install Java
Download and install Java JDK:
Oracle JDK Download
Check installation:
java -version

Step 2: Install Maven
Download Maven:
Apache Maven Official Website
Check installation:
mvn -version

Step 3: Create Project Structure
AI-Chatbot-Assistant/
│
├── backend/
│
└── frontend/

Step 4: Backend Setup (Spring Boot)
Open Backend Folder
Open terminal inside backend folder.
Add Dependencies in pom.xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>

Step 5: Run Spring Boot Application
Run command:
mvn spring-boot:run
Server starts on:
http://localhost:8080
