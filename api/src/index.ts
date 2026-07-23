import http from "node:http";
import { computeBom,railingConfigSchema } from "@railforge/domain";

const PORT = Number(process.env.PORT ?? 3001);

function sendJson(res: http.ServerResponse, status:number,data:unknown): void{
  res.writeHead(status,{"content-type": "application/json"});
  res.end(JSON.stringify(data))
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if(req.method === "OPTIONS"){
    res.writeHead(204);
    res.end();
    return
  }

  if (req.method === "GET" && req.url === "/health") {
    sendJson(res, 200, { status: "ok", service: "api" });
    return;
  }

  if (req.method === "POST" && req.url === "/quote") {
    let body = "";
    for await (const chunk of req) {
      body += chunk;
    }

    let raw: unknown;
    try {
      raw = JSON.parse(body);
    } catch {
      sendJson(res, 400, { error: "malformed JSON" });
      return;
    }

    const result = railingConfigSchema.safeParse(raw);
    if (!result.success) {
      sendJson(res, 400, { error: "invalid config", issues: result.error.issues });
      return;
    }

    const bom = computeBom(result.data);   
    sendJson(res, 200, bom);               
    return;
  }                                        

  sendJson(res, 404, { error: "not found" });  
});

server.listen(PORT, () => console.log(`api listening on :${PORT}`));