export type AiModelExecutionMode = "internal" | "external";

export type AiModelSelection = Readonly<{
  mode: AiModelExecutionMode;
  modelId: string;
}>;
