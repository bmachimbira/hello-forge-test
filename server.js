const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    status: "ok",
    app: "hello-forge",
    db: process.env.DATABASE_URL ? "linked" : "none",
    redis: process.env.REDIS_URL ? "linked" : "none",
    time: new Date().toISOString()
  }));
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Listening on :${PORT}`));
