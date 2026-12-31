// happy-dom `Response` lacks `bytes()`, called by Shiki's oniguruma loader
if (!Response.prototype.bytes) {
  Response.prototype.bytes = async function bytes() {
    return new Uint8Array(await this.arrayBuffer())
  }
}
