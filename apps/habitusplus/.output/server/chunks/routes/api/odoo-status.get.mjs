import { d as defineEventHandler, u as useRuntimeConfig } from '../../nitro/nitro.mjs';
import 'unhead/server';
import 'vue';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const odooStatus_get = defineEventHandler(async (event) => {
  var _a, _b;
  const { odoo } = useRuntimeConfig(event);
  if (!odoo.url) {
    return { configured: false, ok: false, version: null };
  }
  try {
    const res = await $fetch(
      `${odoo.url.replace(/\/$/, "")}/web/webclient/version_info`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { jsonrpc: "2.0", method: "call", params: {} }
      }
    );
    return { configured: true, ok: true, version: (_b = (_a = res.result) == null ? void 0 : _a.server_version) != null ? _b : null };
  } catch {
    return { configured: true, ok: false, version: null };
  }
});

export { odooStatus_get as default };
//# sourceMappingURL=odoo-status.get.mjs.map
