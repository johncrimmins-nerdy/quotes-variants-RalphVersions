import 'server-only';

const logError = async (e, msg?) => {
  console.error(msg, e);
  await import(/* webpackIgnore: true */ 'newrelic').then((mod) => mod.default?.noticeError(e));
};

export default logError;
