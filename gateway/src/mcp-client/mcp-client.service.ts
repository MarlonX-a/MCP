import { Injectable } from "@nestjs/common";
import axios from "axios";

@Injectable()
export class McpClientService {
  private readonly url = process.env.MCP_RPC_URL ?? "http://localhost:3005/rpc";

  async callTool(name: string, args: any) {
    const r = await axios.post(this.url, {
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: { name, arguments: args },
    });

    if (r.data?.error) {
      // ✅ devolvemos el detalle JSON-RPC tal cual
      throw new Error(
        `MCP tool "${name}" failed: ${JSON.stringify(r.data.error)}`
      );
    }

    return r.data.result;
  }

  async listTools() {
    const r = await axios.post(this.url, {
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/list",
      params: {},
    });

    if (r.data?.error) {
      throw new Error(`MCP tools/list failed: ${JSON.stringify(r.data.error)}`);
    }

    return r.data.result;
  }
}
