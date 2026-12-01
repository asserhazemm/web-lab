# Lab 8 – Node.js Backend (Mini‑Twitter REST API)

CSE343 Web Development – Lab 8

A simple Twitter‑like REST API built with **Node.js** and **Express**. Data is stored in memory (JavaScript arrays), so it resets whenever the server restarts.

## Getting Started

**Requirements:** Node.js installed (`node --version` should work).

```bash
git clone <your-repo-url>
cd <repo-folder>
npm install
npm start
```

The server runs on **http://localhost:3000**.

## Data Models

**Post**
```json
{ "id": 1, "title": "Hello", "content": "My first post" }
```

**Comment**
```json
{ "id": 1, "postId": 1, "content": "Nice post!" }
```

## API Documentation

Base URL: `http://localhost:3000`

All request and response bodies are JSON. Send the header `Content-Type: application/json` with any request that has a body.

| # | Action | Method | Endpoint |
|---|--------|--------|----------|
| 1 | Read all posts | GET | `/posts` |
| 2 | Upload a post | POST | `/posts` |
| 3 | Edit a post | PUT | `/posts/:id` |
| 4 | Delete a post | DELETE | `/posts/:id` |
| 5 | Add a comment to a post | POST | `/posts/:id/comments` |
| 6 | Read a post's comments | GET | `/posts/:id/comments` |

---

### 1. Read all posts
`GET /posts`

**Response – 200 OK**
```json
[
  { "id": 1, "title": "Hello", "content": "My first post" }
]
```

---

### 2. Upload a post
`POST /posts`

**Request body**
```json
{ "title": "Hello", "content": "My first post" }
```

**Responses**
- `201 Created` – returns the created post
  ```json
  { "id": 1, "title": "Hello", "content": "My first post" }
  ```
- `400 Bad Request` – `title` or `content` is missing
  ```json
  { "error": "title and content are required" }
  ```

---

### 3. Edit a post
`PUT /posts/:id`

**Path parameter:** `id` – the ID of the post.

**Request body** (send one or both fields)
```json
{ "title": "Updated title", "content": "Updated content" }
```

**Responses**
- `200 OK` – returns the updated post
- `404 Not Found` – no post with this ID
  ```json
  { "error": "Post not found" }
  ```

---

### 4. Delete a post
`DELETE /posts/:id`

Deletes the post and all of its comments.

**Path parameter:** `id` – the ID of the post.

**Responses**
- `204 No Content` – deleted successfully (empty body)
- `404 Not Found` – no post with this ID

---

### 5. Add a comment to a post
`POST /posts/:id/comments`

**Path parameter:** `id` – the ID of the post being commented on.

**Request body**
```json
{ "content": "Nice post!" }
```

**Responses**
- `201 Created` – returns the created comment
  ```json
  { "id": 1, "postId": 1, "content": "Nice post!" }
  ```
- `400 Bad Request` – `content` is missing
- `404 Not Found` – no post with this ID

---

### 6. Read a post's comments
`GET /posts/:id/comments`

**Path parameter:** `id` – the ID of the post.

**Responses**
- `200 OK` – array of comments for that post
  ```json
  [
    { "id": 1, "postId": 1, "content": "Nice post!" }
  ]
  ```
- `404 Not Found` – no post with this ID

---

## Example Requests (PowerShell)

```powershell
# Create a post
Invoke-RestMethod -Method Post -Uri http://localhost:3000/posts -ContentType "application/json" -Body '{"title":"Hello","content":"My first post"}'

# Get all posts
Invoke-RestMethod -Uri http://localhost:3000/posts

# Edit post 1
Invoke-RestMethod -Method Put -Uri http://localhost:3000/posts/1 -ContentType "application/json" -Body '{"title":"Updated title"}'

# Add a comment to post 1
Invoke-RestMethod -Method Post -Uri http://localhost:3000/posts/1/comments -ContentType "application/json" -Body '{"content":"Nice post!"}'

# Get comments of post 1
Invoke-RestMethod -Uri http://localhost:3000/posts/1/comments

# Delete post 1
Invoke-RestMethod -Method Delete -Uri http://localhost:3000/posts/1
```

## Example Requests (curl)

```bash
curl -X POST http://localhost:3000/posts -H "Content-Type: application/json" -d '{"title":"Hello","content":"My first post"}'
curl http://localhost:3000/posts
curl -X PUT http://localhost:3000/posts/1 -H "Content-Type: application/json" -d '{"title":"Updated title"}'
curl -X POST http://localhost:3000/posts/1/comments -H "Content-Type: application/json" -d '{"content":"Nice post!"}'
curl http://localhost:3000/posts/1/comments
curl -X DELETE http://localhost:3000/posts/1
```

## Project Structure

```
.
├── server.js        # Express server and all endpoints
├── package.json
├── .gitignore
└── README.md        # API documentation
```

## Tech Stack

- Node.js
- Express
