import app from "./app.js";
import http from "http";
import config from "./config/config.js";

const PORT = config.PORT;

const server = http.createServer(app);

server.listen(PORT, () => {
    console.log(`[User service] running on port ${PORT}`);
});
