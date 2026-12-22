// Email Worker for info@padsolv.com: forwards every message to all addresses in
// the FORWARD_TO secret (comma-separated, each a verified Email Routing destination).
const worker = {
  async email(message, env) {
    const to = (env.FORWARD_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
    const results = await Promise.allSettled(to.map((addr) => message.forward(addr)));
    const failed = results.filter((r) => r.status === "rejected");
    for (const f of failed) console.error("forward failed:", String(f.reason));
    if (to.length === 0 || failed.length === to.length) {
      message.setReject("Temporary delivery failure");
    }
  },
};

export default worker;
