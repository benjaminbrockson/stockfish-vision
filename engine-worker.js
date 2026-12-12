// Stockfish 19 Lite, single-threaded browser worker.
// Use the stable 19.0.1 package: 19.0.2 was returning a failed CDN script load
// for this deployment. Keep the matching WASM beside the JS on the same CDN path.
const ENGINE_ROOT = "https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/";
self.Module = {
  locateFile: function (path) {
    return ENGINE_ROOT + path;
  }
};
try {
  importScripts(ENGINE_ROOT + "stockfish-19-lite-single.js");
} catch (firstError) {
  // Backup CDN in case jsDelivr is unavailable on the user's network.
  const BACKUP_ROOT = "https://unpkg.com/stockfish@19.0.1/bin/";
  self.Module.locateFile = function (path) {
    return BACKUP_ROOT + path;
  };
  try {
    importScripts(BACKUP_ROOT + "stockfish-19-lite-single.js");
  } catch (secondError) {
    self.postMessage("error Stockfish download failed. Please check your internet connection and refresh.");
    throw secondError;
  }
}
