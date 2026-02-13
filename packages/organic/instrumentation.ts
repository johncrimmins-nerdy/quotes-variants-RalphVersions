export function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    process.on('unhandledRejection', (reason: string, p: Promise<any>) => {
      console.error('Unhandled Rejection at:', p, 'reason:', reason);
    });
  }
}
