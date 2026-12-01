import type {ApiErrorPayload} from "@/shared/domain/api-error/api-error.types";

export class ApiClientError extends Error {
  public readonly code: string;
  public readonly metadata: ApiErrorPayload["metadata"];
  public readonly status: number | null;

  public constructor(payload: ApiErrorPayload, status: number | null = null) {
    super(payload.message);
    this.name = "ApiClientError";
    this.code = payload.code;
    this.metadata = payload.metadata;
    this.status = status;
  }
}
