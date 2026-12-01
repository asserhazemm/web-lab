const express = require("express");
const app = express();

// Middleware: parse JSON bodies into req.body
app.use(express.json());

// Optional CORS middleware so a browser frontend (Lab 7's fetch code)
// running on another origin/port can call this server.
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// ---------- "Database" (just arrays) ----------
const posts = [];     // { id, title, content }
const comments = [];  // { id, postId, content }
let nextPostId = 1;
let nextCommentId = 1;

// Helper: find a post by the :id path parameter (ids in the URL are strings)
function findPost(idParam) {
  return posts.find((p) => p.id === Number(idParam));
}

// ---------- Posts ----------

// Read all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Upload (create) a post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }
  const post = { id: nextPostId++, title, content };
  posts.push(post);
  res.status(201).json(post);
});

// Edit a post
app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  res.json(post);
});

// Delete a post (and its comments)
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });

  const [deleted] = posts.splice(index, 1);

  // Remove the deleted post's comments (iterate backwards so splice is safe)
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === deleted.id) comments.splice(i, 1);
  }
  res.status(204).end();
});

// ---------- Comments ----------

// Read the comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json(comments.filter((c) => c.postId === post.id));
});

// Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "content is required" });

  const comment = { id: nextCommentId++, postId: post.id, content };
  comments.push(comment);
  res.status(201).json(comment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
