export const maxBodyBytes = 8 * 1024;

export const routeErrors = {
  tooLarge: 'The request is larger than 8 KB.',
  notJson: 'The request body must be JSON.',
  missingKey: 'The server is missing its model key.',
} as const;
