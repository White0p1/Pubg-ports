// PUBG Mobile Global port block
// Bundle ID: com.tencent.ig
// Edit BLOCK_PORTS array below — add/remove ports yourself

const BLOCK_PORTS = [17000, 17001]; // <-- YOUR PORTS HERE

const bundleId = "com.tencent.ig";
const processName = "PUBG Mobile";

let matchApp = false;

if (typeof $request !== "undefined" && $request.process) {
  if ($request.process === bundleId || $request.process === processName) {
    matchApp = true;
  }
}

let matchPort = false;
if (typeof $network !== "undefined" && $network.tcp) {
  if (BLOCK_PORTS.includes($network.tcp.dstPort)) {
    matchPort = true;
  }
} else if (typeof $network !== "undefined" && $network.udp) {
  if (BLOCK_PORTS.includes($network.udp.dstPort)) {
    matchPort = true;
  }
}

if (matchApp && matchPort) {
  $done({ reject: true });
} else {
  $done({});
}
