import type {ZodType} from "zod";

import {ApiClientError} from "@/shared/api/api-client-error/api-client-error";
import {buildApiUrl} from "@/shared/config/api-base-url/api-base-url";
import {apiErrorSchema} from "@/shared/schema/api-error/api-error.schema";

/**
 * Выполняет общий JSON HTTP-запрос, проверяет ответ и поднимает типизированную ошибку клиентского API.
 * Фиксирует назначение функции на уровне модуля, не меняя границы ответственности.
 */
export async function requestJson<T>(params: Readonly<{
  path: string;
  schema: ZodType<T, any, unknown>;
  init?: RequestInit;
}>): Promise<T> {
  const response = await fetch(buildApiUrl(params.path), {
    ...params.init,
    headers: {
      Accept: "application/json",
      ...(params.init?.body ? {"Content-Type": "application/json"} : {}),
      ...(params.init?.headers ?? {}),
    },
  });

  const raw = await parseJson(response);

  if (!response.ok) {
    const parsedError = apiErrorSchema.safeParse(raw);
    throw new ApiClientError(
      parsedError.success
        ? parsedError.data
        : {code: `HTTP_${response.status}`, message: "Backend returned an unexpected error response"},
      response.status,
    );
  }

  const parsed = params.schema.safeParse(raw);
  if (!parsed.success) {
    throw new ApiClientError({
      code: "CLIENT_RESPONSE_SCHEMA_INVALID",
      message: "Backend response does not match the expected client contract",
    });
  }

  return parsed.data;
}

async function parseJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new ApiClientError({
      code: "CLIENT_RESPONSE_JSON_INVALID",
      message: "Backend returned a non-JSON response",
    }, response.status);
  }
}
