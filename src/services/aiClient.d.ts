export function setTokenProvider(
  fn: (() => Promise<string | null>) | null
): void;

export function postAi(
  path: string,
  body: unknown
): Promise<any>;

export function groupEntityNames(): string[];
