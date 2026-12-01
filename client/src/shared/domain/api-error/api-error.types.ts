export type ApiErrorMetadataValue = string | number | boolean | null;

export type ApiErrorPayload = Readonly<{
  code: string;
  message: string;
  metadata?: Readonly<Record<string, ApiErrorMetadataValue>>;
}>;
