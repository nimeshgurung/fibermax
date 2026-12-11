type AppConfig = Record<string, unknown>;

type SplashSettings = { image?: string; backgroundColor?: string; resizeMode?: string };

type LoadingScreenUrls = { splash: string; icon: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function splashSettingsOf(config: AppConfig): SplashSettings {
  const plugins = Array.isArray(config.plugins) ? (config.plugins as unknown[]) : [];
  for (const plugin of plugins) {
    if (Array.isArray(plugin) && plugin[0] === 'expo-splash-screen' && isRecord(plugin[1])) {
      return plugin[1];
    }
  }
  return {};
}

export function withLoadingScreen(config: AppConfig, urls: LoadingScreenUrls): AppConfig {
  const settings = splashSettingsOf(config);
  return {
    ...config,
    iconUrl: urls.icon,
    splash: {
      image: settings.image,
      imageUrl: urls.splash,
      backgroundColor: settings.backgroundColor,
      resizeMode: settings.resizeMode ?? 'contain',
    },
  };
}

function absolute(value: unknown, origin: string): unknown {
  return typeof value === 'string' ? new URL(value, origin).href : value;
}

export function placeLoadingScreen(config: AppConfig, origin: string): AppConfig {
  const placed: AppConfig = { ...config };
  if ('iconUrl' in config) placed.iconUrl = absolute(config.iconUrl, origin);
  if (isRecord(config.splash)) {
    placed.splash = { ...config.splash, imageUrl: absolute(config.splash.imageUrl, origin) };
  }
  return placed;
}
