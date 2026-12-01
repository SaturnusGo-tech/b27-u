// client/src/modules/analysis-create/ui/items/create-analysis-model-selector/ui/ui.tsx
import {Bulb, Check, ChevronDown} from "@gravity-ui/icons";
import {Button, Icon} from "@gravity-ui/uikit";
import {useEffect, useId, useRef, useState} from "react";

import "@/modules/analysis-create/styles/create-analysis-model-selector/create-analysis-model-selector.css";

import {useApplicationI18n} from "@/shared/i18n";
import type {CreateAnalysisModelSelectorProps} from "../types/types";

/**
 * Рендерит selector AI-модели в slot глобального topbar рядом с запуском анализа.
 * Компонент не решает routing сам: он только показывает состояние и отдаёт выбор наружу.
 */
export function CreateAnalysisModelSelector(
  props: CreateAnalysisModelSelectorProps,
) {
  const {t} = useApplicationI18n();
  const copy = t.modelSelector;
  const dropdownId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    if (!dropdownOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent): void => {
      const target = event.target;

      if (target instanceof Node && rootRef.current?.contains(target)) {
        return;
      }

      setDropdownOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  return (
    <div ref={rootRef} className="analysis-model-selector">
      <Button
        ref={triggerRef}
        view="flat"
        size="m"
        className="analysis-model-selector__trigger"
        aria-label={copy.triggerAriaLabel}
        aria-expanded={dropdownOpen}
        aria-haspopup="menu"
        aria-controls={dropdownOpen ? dropdownId : undefined}
        onClick={() => setDropdownOpen((current) => !current)}
      >
        <span className="analysis-model-selector__trigger-content">
          <span className="analysis-model-selector__trigger-icon">
            <Icon data={Bulb} size={15} />
          </span>

          <span className="analysis-model-selector__trigger-label">
            {props.activeLabel}
          </span>

          <Icon data={ChevronDown} size={14} />
        </span>
      </Button>

      {dropdownOpen ? (
        <div
          id={dropdownId}
          className="analysis-model-selector__dropdown"
          role="menu"
        >
          <button
            type="button"
            className={itemClassName(props.selection.mode === "internal")}
            role="menuitemradio"
            aria-checked={props.selection.mode === "internal"}
            onClick={() => {
              props.onModeSelect("internal");
              setDropdownOpen(false);
            }}
          >
            <CheckMark visible={props.selection.mode === "internal"} />

            <ItemCopy
              title={copy.internalModeLabel}
              description={copy.internalModeDescription}
            />
          </button>

          {props.externalOptions.map((option) => {
            const selected =
              props.selection.mode === "external" &&
              props.selection.modelId === option.modelId;

            return (
              <button
                key={option.modelId}
                type="button"
                className={externalClassName(selected)}
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => {
                  props.onModeSelect("external");
                  setDropdownOpen(false);
                }}
              >
                <CheckMark visible={selected} />

                <ItemCopy
                  title={option.label}
                  description={option.description}
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function CheckMark({visible}: Readonly<{visible: boolean}>) {
  return (
    <span className="analysis-model-selector__dropdown-check" aria-hidden="true">
      {visible ? <Icon data={Check} size={13} /> : null}
    </span>
  );
}

function ItemCopy({
  title,
  description,
}: Readonly<{title: string; description: string}>) {
  return (
    <span className="analysis-model-selector__dropdown-copy">
      <span className="analysis-model-selector__dropdown-title">{title}</span>

      <span className="analysis-model-selector__dropdown-description">
        {description}
      </span>
    </span>
  );
}

function itemClassName(selected: boolean): string {
  return selected
    ? "analysis-model-selector__dropdown-item analysis-model-selector__dropdown-item--selected"
    : "analysis-model-selector__dropdown-item";
}

function externalClassName(selected: boolean): string {
  return `${itemClassName(selected)} analysis-model-selector__dropdown-item--external`;
}
