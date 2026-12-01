import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";
import type {EditableTestCasesSnapshot} from "@/modules/test-cases/domain/editable-test-cases/editable-test-cases.types";
import {editableTestCasesSnapshotSchema} from "@/modules/test-cases/schema/editable-test-cases/editable-test-cases.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Возвращает `Editable Test Cases` из backend API для модуля сгенерированных тест-кейсов.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function getEditableTestCases(sessionId: string): Promise<EditableTestCasesSnapshot> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/test-cases`,
    schema: editableTestCasesSnapshotSchema,
  });
}

/**
 * Обновляет `Editable Test Case` через backend API в контуре модуля сгенерированных тест-кейсов.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function updateEditableTestCase(input: Readonly<{
  sessionId: string;
  expectedRevision: number;
  testCase: GeneratedTestCase;
}>): Promise<EditableTestCasesSnapshot> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(input.sessionId)}/test-cases/${encodeURIComponent(input.testCase.id)}`,
    schema: editableTestCasesSnapshotSchema,
    init: {
      method: "PUT",
      body: JSON.stringify({expectedRevision: input.expectedRevision, testCase: input.testCase}),
    },
  });
}

/**
 * Удаляет `Editable Test Case` через backend API в контуре модуля сгенерированных тест-кейсов.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function deleteEditableTestCase(input: Readonly<{
  sessionId: string;
  expectedRevision: number;
  caseId: string;
}>): Promise<EditableTestCasesSnapshot> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(input.sessionId)}/test-cases/${encodeURIComponent(input.caseId)}?expectedRevision=${input.expectedRevision}`,
    schema: editableTestCasesSnapshotSchema,
    init: {method: "DELETE"},
  });
}
