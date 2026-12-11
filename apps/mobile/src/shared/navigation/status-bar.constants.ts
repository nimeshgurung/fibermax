import Constants, { ExecutionEnvironment } from 'expo-constants';

export const screensDrawStatusBar =
  Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;
