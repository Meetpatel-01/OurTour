export const devLogger = (msg: string) => {
  if (process.env.NODE_ENV === "development") {
    console.log(`[DEV]: ${msg}`);
  }
};
