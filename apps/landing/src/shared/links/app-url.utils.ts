const DEPLOYED_APP = 'https://fibermax-app.zomdu-web.workers.dev';

const configuredUrl = (import.meta.env.VITE_APP_URL as string | undefined)?.trim() ?? '';

export const appUrl = configuredUrl.length > 0 ? configuredUrl : DEPLOYED_APP;
