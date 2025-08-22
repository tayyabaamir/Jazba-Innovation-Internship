const http = require("http");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const addNote = require("./notes/addNote");
const listNotes = require("./notes/listNotes");
const deleteNote = require("./notes/deleteNote");
const editNote = require("./notes/editNote");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    // Serve frontend
    fs.readFile(path.join(__dirname, "public", "index.html"), (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }
  else if (req.url.startsWith("/style.css")) {
    fs.readFile(path.join(__dirname, "public", "style.css"), (err, data) => {
      res.writeHead(200, { "Content-Type": "text/css" });
      res.end(data);
    });
  }
  else if (req.url.startsWith("/script.js")) {
    fs.readFile(path.join(__dirname, "public", "script.js"), (err, data) => {
      res.writeHead(200, { "Content-Type": "application/javascript" });
      res.end(data);
    });
  }
  else if (req.url.startsWith("/bg.jpg")) {
    const imgPath = path.join(__dirname, "public", "bg.jpg");
    fs.readFile(imgPath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Not Found' }));
      }
      res.writeHead(200, { "Content-Type": "image/jpeg" });
      res.end(data);
    });
  }
  else if (req.url === "/notes" && req.method === "GET") {
    const notes = listNotes(true); // return array
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(notes));
  }
  else if (req.url === "/notes" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const { title, content } = JSON.parse(body);
      addNote(title, content);
      res.writeHead(201);
      res.end("Note added");
    });
  }
  else if (req.url.startsWith("/notes") && req.method === "DELETE") {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const title = url.searchParams.get("title");
    deleteNote(title);
    res.writeHead(200);
    res.end("Note deleted");
  }
  else if (req.url.startsWith("/notes") && req.method === "PUT") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", async () => {
      try {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const oldTitle = url.searchParams.get("oldTitle");
        const { title, content } = JSON.parse(body);
        
        // Create a mock request object with the parsed data
        const mockReq = {
          query: { oldTitle },
          body: { title, content }
        };
        
        // Create a mock response object
        const mockRes = {
          status: function(code) {
            this.statusCode = code;
            return this;
          },
          json: function(data) {
            res.writeHead(this.statusCode || 200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(data));
          }
        };
        
        await editNote(mockReq, mockRes);
      } catch (error) {
        console.error('Error in PUT /notes:', error);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid request' }));
      }
    });
  }
  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
