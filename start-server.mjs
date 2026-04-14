// Wrapper to ensure node binary is findable by Turbopack's child process spawning
const nodeBinDir = "/Users/jenniferchen/.nvm/versions/node/v20.20.2/bin";
process.env.PATH = `${nodeBinDir}:${process.env.PATH || "/usr/local/bin:/usr/bin:/bin"}`;

// Equivalent to: next dev --port 3000
process.argv = [process.argv[0], process.argv[1], "start", "--port", "3000"];
await import("/Users/jenniferchen/Desktop/AI@GSB/interview-simulator/node_modules/next/dist/bin/next");
