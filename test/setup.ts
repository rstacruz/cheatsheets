// happy-dom's `Response` predates `Response.bytes()`, which Shiki's
// oniguruma WASM loader calls when it is imported. Backfill it from
// `arrayBuffer()` so the real engine runs under tests.
if (!Response.prototype.bytes) {
  Response.prototype.bytes = async function bytes() {
    return new Uint8Array(await this.arrayBuffer())
  }
}
