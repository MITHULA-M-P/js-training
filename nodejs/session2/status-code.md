# HTTP Status Codes

## 200 OK
Request completed successfully.

Example:
GET /users

---

## 201 Created
A new resource has been created.

Example:
POST /users

---

## 400 Bad Request
The client sent invalid data.

Example:
Missing required fields.

---

## 401 Unauthorized
User is not logged in.

Example:
Accessing a protected API without authentication.

---

## 403 Forbidden
User is authenticated but does not have permission.

Example:
Normal user trying to delete another user's account.

---

## 404 Not Found
Requested resource does not exist.

Example:
GET /users/100

---

## 500 Internal Server Error
Unexpected server error.

Example:
Database connection failed.