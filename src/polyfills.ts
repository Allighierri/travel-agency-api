// Node.js 25+ removed buffer.SlowBuffer, but jsonwebtoken 8 (through buffer-equal-constant-time)
// still reads it when it is loaded. Must be imported before anything that loads jsonwebtoken.
import buffer from 'buffer';

const bufferModule = buffer as typeof buffer & { SlowBuffer?: unknown };
if (!bufferModule.SlowBuffer) {
  bufferModule.SlowBuffer = buffer.Buffer;
}
