ObjC.import("Foundation")

function speed(bytesPerSec) {
  if (!bytesPerSec) return "?"
  let bits = bytesPerSec * 8
  const units = ["", "K", "M", "G", "T"], places = [0, 1, 2, 3, 3]
  let u = 0
  while (bits >= 2000 && u < 4) { u++; bits /= 1000 }
  return `${bits.toFixed(places[u])} ${units[u]}bps`
}

function run(argv) {
  const action = argv[0], path = argv[1]
  const text = $.NSString.stringWithContentsOfFileEncodingError(path, $.NSUTF8StringEncoding, $())
  const raw = text ? ObjC.unwrap(text).trim() : ""
  if (!raw) return JSON.stringify({})
  const r = JSON.parse(raw)
  const url = r.result && r.result.url
  if (action === "open") {
    return url ? JSON.stringify({ open: { type: "url", src: url } }) : JSON.stringify({})
  }
  const summary = [
    `ISP: ${r.isp}`,
    `Server: ${r.server && r.server.name}`,
    `Ping: ${r.ping && r.ping.latency ? r.ping.latency.toFixed(1) + " ms" : "?"}`,
    `Download: ${speed(r.download && r.download.bandwidth)}`,
    `Upload: ${speed(r.upload && r.upload.bandwidth)}`,
    `Result: ${url || ""}`
  ].join("; ")
  return JSON.stringify({ copy: { type: "text", src: summary } })
}
