# REST APIs — Session 1 Activity Answers

## Section 1 — Reading Existing APIs

### Task 1.1

```bash
curl -i https://jsonplaceholder.typicode.com/users
```

**Answers**

- Status Code: `200 OK`
- Content-Type: `application/json; charset=utf-8`
- Users Returned: `10`
- URL Structure: Collection resource (`/users`)

---

### Task 1.2

```bash
curl -i https://jsonplaceholder.typicode.com/users/3
```

```bash
curl -i https://jsonplaceholder.typicode.com/users/9999
```

**Answers**

- Status Code: `404 Not Found`
- Response Body:

```json
{}
```

- The API returns **404 Not Found** with an empty JSON object when the resource does not exist.

---

### Task 1.3

```bash
curl -i "https://jsonplaceholder.typicode.com/posts?userId=1"
```

**Answers**

- Posts Returned: `10`

- Path:
```
/posts
```

- Query String:
```
?userId=1
```

Try:

```bash
curl -i https://jsonplaceholder.typicode.com/users/1/posts
```

Both return the same results.

**Preferred URL**

```
/users/1/posts
```

because it clearly represents the relationship between a user and their posts.

---

# Section 2 — HTTP Methods

## Task 2.1 — POST

```bash
curl -X POST https://jsonplaceholder.typicode.com/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"REST is easy","body":"Once you know the verbs","userId":1}'
```

**Answers**

- Status Code: `201 Created`

Response:

```json
{
  "id": 101,
  "title": "REST is easy",
  "body": "Once you know the verbs",
  "userId": 1
}
```

- Assigned ID: `101`
- Location Header: **No**

**Comment**

Sending the same POST request again would create another resource.

A well-designed API should return:

```
409 Conflict
```

if duplicate creation is not allowed.

---

## Task 2.2 — PUT vs PATCH

PUT Response

```json
{
  "id": 1,
  "title": "Replaced title",
  "body": "All fields replaced",
  "userId": 1
}
```

PATCH Response

```json
{
  "title": "Just the title changed"
}
```

**Answers**

- PUT replaces the entire resource.
- PATCH updates only the supplied fields.
- PATCH only required one field because only the title changed.

Use:

- PUT → Replace complete intern details.
- PATCH → Update only score, attendance, etc.

---

## Task 2.3 — DELETE

```bash
curl -i -X DELETE https://jsonplaceholder.typicode.com/posts/1
```

**Answers**

- Status Code: `200 OK`
- Response Body:

```json
{}
```

More appropriate status:

```
204 No Content
```

because no response body is required after a successful deletion.

---

# Section 3 — Status Codes

## Task 3.1

| Scenario | Status Code | Reason |
|------------|------------|--------|
| GET /interns | 200 | Success |
| POST /interns | 201 | Resource created |
| DELETE /interns/42 | 204 | Deleted successfully |
| GET /interns/9999 | 404 | Resource not found |
| POST missing name | 400 | Bad Request |
| User not logged in | 401 | Unauthorized |
| Logged in but not admin | 403 | Forbidden |
| Database crashed | 500 | Internal Server Error |

---

## Task 3.2

### Bug A

Wrong:

```
200 OK
{
  "error": "Intern not found"
}
```

Correct:

```
404 Not Found
```

---

### Bug B

Correct Status:

```
201 Created
```

---

### Bug C

Better Status:

```
204 No Content
```

---

### Bug D

Correct Status:

```
401 Unauthorized
```

because the token is expired.

---

**Comment**

Returning **200 OK** with an error body causes frontend applications to assume the request succeeded, leading to incorrect application behavior.

---

# Section 4 — Parameters

## Task 4.1

### A

```
GET /interns/42
```

(Path Parameter)

### B

```
GET /interns?role=Frontend
```

(Query Parameter)

### C

```
GET /interns?limit=5&sort=score&order=desc
```

(Query Parameters)

### D

```
GET /interns/42/attendance
```

(Path Parameter)

### E

```
GET /interns?name=Rahu
```

(Query Parameter)

---

## Task 4.2

**Answers**

- Fake token does not return 401 because JSONPlaceholder ignores Authorization headers.
- A real API validates the Authorization token.
- **401** → Authentication failed.
- **403** → Authenticated but lacks permission.

---

## Task 4.3 — Intern Dashboard API

| Action | Method | URL | Request Body | Status |
|--------|--------|-----|--------------|--------|
| List all interns | GET | /interns | None | 200 |
| Get intern #7 | GET | /interns/7 | None | 200 |
| Create intern | POST | /interns | name, role, score, isPresent | 201 |
| Update intern #7 score | PATCH | /interns/7 | `{ "score": 95 }` | 200 |
| Replace intern #7 | PUT | /interns/7 | Complete intern object | 200 |
| Delete intern #7 | DELETE | /interns/7 | None | 204 |
| List Backend interns | GET | /interns?role=Backend | None | 200 |
| Attendance | GET | /interns/7/attendance | None | 200 |

**Comment**

Using `/interns/{id}/attendance` clearly represents that attendance belongs to a specific intern. A separate `/attendance` resource is useful when attendance records need to be queried independently.

---

# Section 5

## Task 5.1

```bash
curl -v https://jsonplaceholder.typicode.com/users/1
```

**Answers**

- `>` → Request headers
- `<` → Response headers
- Blank line separates headers and body.
- Host Header:

```
Host: jsonplaceholder.typicode.com
```

---

## Task 5.2

**Comment**

The **Service Layer** should make the POST request because it contains business logic. The UI only triggers the action, while the repository handles data access.

---

## Task 5.3

**Answers**

- Missing `Content-Type` still works in JSONPlaceholder.
- A production API should return **400 Bad Request** or **415 Unsupported Media Type**.
- Non-existent endpoint returns:

```
404 Not Found
```

A production API should return:

```json
{
  "status": 404,
  "error": "Not Found",
  "message": "Resource not found",
  "timestamp": "2026-08-03T14:34:00Z"
}
```

---

# Section 6

## Task 6.1

| Mistake | Correct Design |
|----------|----------------|
| GET /getAllInterns | GET /interns |
| POST /interns/delete/42 | DELETE /interns/42 |
| GET /createIntern?... | POST /interns |
| POST /interns/42/updateScore | PATCH /interns/42 |
| DELETE /interns?id=42 | DELETE /interns/42 |

---

## Task 6.2 — Projects API

| Action | Method | URL | Status |
|----------|--------|-----|--------|
| List projects | GET | /projects | 200 |
| Get project | GET | /projects/{id} | 200 |
| Create project | POST | /projects | 201 |
| List projects for an intern | GET | /interns/{id}/projects | 200 |
| Assign intern to project | POST | /projects/{projectId}/interns/{internId} | 201 |
| Remove intern from project | DELETE | /projects/{projectId}/interns/{internId} | 204 |

**Comment**

Both endpoint styles are valid:

- `POST /projects/{projectId}/interns/{internId}`
- `POST /interns/{internId}/projects/{projectId}`

We have to choose the one that matches the primary owner of the relationship in our API design.