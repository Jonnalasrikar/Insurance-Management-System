# Insurance Management System - Microservices

A comprehensive microservices-based insurance management system built with Spring Boot, Spring Cloud, and MySQL.

## Architecture

- **API Gateway**: Routes and authentication
- **Eureka Server**: Service discovery
- **Config Server**: Centralized configuration
- **Auth Service**: Authentication and user management
- **Customer Service**: Customer profile management
- **Policy Service**: Insurance policy management
- **Claim Service**: Claim processing
- **Agent Service**: Agent management
- **Notification Service**: Email and notification system

## Technology Stack

- Spring Boot 3.2.0
- Spring Cloud 2023.0.0
- Spring Security with JWT
- MySQL 8.0
- Lombok
- Maven

## Quick Start

1. Start MySQL server
2. Create required databases
3. Run services in order:
   - Eureka Server (8761)
   - Config Server (8888)
   - Auth Service (8081)
   - API Gateway (8080)
   - Other services (8082-8086)

## API Documentation

Access the services through API Gateway at `http://localhost:8080`

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Customer Management
- GET/POST/PUT/DELETE `/api/customers/**`

### Policy Management
- GET/POST/PUT/DELETE `/api/policies/**`

### Claim Processing
- GET/POST/PUT `/api/claims/**`

### Agent Management
- GET/POST/PUT `/api/agents/**`

### Notifications
- GET/POST `/api/notifications/**`