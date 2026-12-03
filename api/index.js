import { readFileSync } from "node:fs";
import jsonServer from "json-server";

// Serverless demo data lasts only as long as this instance. Never write to the
// deployment filesystem or use this store for shared production data.
const data = JSON.parse(readFileSync(new URL("../db.json", import.meta.url), "utf8"));
const server = jsonServer.create();
server.use(jsonServer.bodyParser);
server.use(jsonServer.router(data));

export default function handleDemoCities(req, res) {
  const request = new URL(req.url, "http://localhost");
  const demoRoute = request.searchParams.get("demoRoute") ?? request.pathname.replace(/^\/api\//, "");
  if (!/^cities(?:\/[a-zA-Z0-9_-]+)?$/.test(demoRoute)) {
    res.statusCode = 404;
    return res.end("Unknown demo endpoint");
  }
  request.searchParams.delete("demoRoute");
  req.url = "/" + demoRoute + request.search;
  return server(req, res);
}
