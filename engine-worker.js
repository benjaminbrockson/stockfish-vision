// Stockfish 19 Lite, single-threaded browser worker.
const ENGINE_ROOT = "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/";
self.Module = self.Module || {};
self.Module.locateFile = function (path) {
  return ENGINE_ROOT + path;
};
importScripts(ENGINE_ROOT + "stockfish-19-lite-single.js");
