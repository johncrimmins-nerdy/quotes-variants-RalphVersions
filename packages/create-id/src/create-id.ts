/**
 * Creates a random ID that can be used in `useState` to ID any control. Great for accessibility
 * tags like aria-labelledby.
 */
export default function createId() {
  return '_' + (process.env.JEST_WORKER_ID ? 'generated_id' : Math.random().toString(36).slice(2));
}
