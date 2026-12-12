
const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

const wss = new WebSocket.Server({ server });

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("AEGIS Backend is Running!");
});

app.post("/telemetry", (req, res) => {
  const telemetry = req.body;

  console.log("Received telemetry:", telemetry);

  const message = JSON.stringify(telemetry);

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });

  res.status(200).json({
    ok: true,
    message: "Telemetry received successfully"
  });
});

wss.on("connection", (ws) => {
  console.log("Dashboard connected via WebSocket");

  ws.on("close", () => {
    console.log("Dashboard disconnected");
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`AEGIS Backend running on port ${PORT}`);
});
