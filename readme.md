# Authentication API Documentation

## Overview
This API provides authentication and profile management for Users and Service Providers.

## User Routes

### **1. Register User**
**Endpoint:** `POST /api/user/register`

**Description:** Registers a new user.

**Request Body:**
```json
{
  "fullname": { "firstName": "John", "lastName": "Doe" },
  "email": "john.doe@example.com",
  "phone": "9876543210",
  "password": "securepassword",
  "profileImage": "https://example.com/image.jpg",
  "location": { "latitude": 22.5726, "longitude": 88.3639 }
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": { "id": "123", "email": "john.doe@example.com" }
}
```

---

### **2. Login User**
**Endpoint:** `POST /api/user/login`

**Description:** Logs in a user and returns an authentication token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": { "id": "123", "email": "john.doe@example.com" }
}
```

---

### **3. Get User Profile**
**Endpoint:** `GET /api/user/profile`

**Description:** Fetches the authenticated user's profile.

**Headers:**
```json
{
  "Authorization": "Bearer jwt_token_here"
}
```

**Response:**
```json
{
  "user": {
    "id": "123",
    "fullname": { "firstName": "John", "lastName": "Doe" },
    "email": "john.doe@example.com",
    "phone": "9876543210",
    "location": { "latitude": 22.5726, "longitude": 88.3639 }
  }
}
```

---

### **4. Logout User**
**Endpoint:** `POST /api/user/logout`

**Description:** Logs out the user and clears authentication.

**Response:**
```json
{
  "message": "User logged out successfully"
}
```

---

## Service Provider Routes

### **1. Register Service Provider**
**Endpoint:** `POST /api/service-provider/register`

**Description:** Registers a new service provider.

**Request Body:**
```json
{
  "firstName": "Mike",
  "lastName": "Smith",
  "email": "mike.smith@example.com",
  "phone": "9876543211",
  "password": "securepassword",
  "profileImage": "https://example.com/image.jpg",
  "location": { "latitude": 23.0225, "longitude": 72.5714 },
  "service": {
    "name": "Electrician",
    "pricingModel": "Hourly",
    "price": 500
  }
}
```

**Response:**
```json
{
  "message": "Service Provider registered successfully",
  "serviceProvider": { "id": "456", "email": "mike.smith@example.com" }
}
```

---

### **2. Login Service Provider**
**Endpoint:** `POST /api/service-provider/login`

**Description:** Logs in a service provider and returns an authentication token.

**Request Body:**
```json
{
  "email": "mike.smith@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "serviceProvider": { "id": "456", "email": "mike.smith@example.com" }
}
```

---

### **3. Get Service Provider Profile**
**Endpoint:** `GET /api/service-provider/profile`

**Description:** Fetches the authenticated service provider's profile.

**Headers:**
```json
{
  "Authorization": "Bearer jwt_token_here"
}
```

**Response:**
```json
{
  "serviceProvider": {
    "id": "456",
    "firstName": "Mike",
    "lastName": "Smith",
    "email": "mike.smith@example.com",
    "phone": "9876543211",
    "location": { "latitude": 23.0225, "longitude": 72.5714 },
    "service": {
      "name": "Electrician",
      "pricingModel": "Hourly",
      "price": 500
    }
  }
}
```

---

### **4. Logout Service Provider**
**Endpoint:** `POST /api/service-provider/logout`

**Description:** Logs out the service provider and clears authentication.

**Response:**
```json
{
  "message": "Service Provider logged out successfully"
}
```

---

## **Notes**
- All responses are in JSON format.
- Authentication is handled via JWT tokens.
- Secure endpoints require a `Bearer Token` in the `Authorization` header.
- Proper validation is implemented for each route.
- Service providers must provide service details during registration.

