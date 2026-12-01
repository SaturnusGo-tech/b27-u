import {useCallback, useEffect, useRef, useState} from "react";

type TracePosition = Readonly<{
  x: number;
  y: number;
}>;

export type UseTraceDragResult = Readonly<{
  position: TracePosition | null;
  isDragging: boolean;
  leftBound: number;
  panelRef: React.RefObject<HTMLElement | null>;
  onHandlePointerDown: (event: React.PointerEvent<HTMLElement>) => void;
  snapToPoint: (clientX: number, clientY: number) => void;
}>;

const VIEWPORT_MARGIN = 16;

/**
 * Селектор левого aside header. Ширина панели меняется
 * при сворачивании/разворачивании, поэтому окно не должно «прилипать» под неё.
 */
const ASIDE_SELECTOR = '[class*="gn-aside-header__aside"]';

/**
 * Перетаскивание плавающего окна мышью за переданную «ручку» (заголовок).
 * Позиция хранится как смещение от левого верхнего угла вьюпорта и
 * удерживается в его границах, чтобы окно нельзя было утащить за экран.
 *
 * Левая граница учитывает ширину aside header (свёрнутый/раскрытый) — окно не
 * залезает под навигацию. При отпускании мыши окно «прилипает» к ближайшему из
 * 4 углов рабочей области; плавный переход обеспечивает CSS-transition (см.
 * стили), выключенный во время перетаскивания, чтобы окно шло за курсором без
 * задержки. При сворачивании/разворачивании навигации окно переедет следом.
 */
export function useTraceDrag(): UseTraceDragResult {
  const panelRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState<TracePosition | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [leftBound, setLeftBound] = useState(VIEWPORT_MARGIN);
  const pointerOffsetRef = useRef<TracePosition>({x: 0, y: 0});
  // Признак активного перетаскивания для слушателей, которые не должны
  // пересчитывать позицию, пока окно следует за курсором.
  const isDraggingRef = useRef(false);
  // Идентификатор отложенного кадра «приклеивания» к углу (для отмены).
  const snapFrameRef = useRef<number | null>(null);

  // Левая граница рабочей области = правый край aside header + отступ.
  const getLeftBound = useCallback((): number => {
    const aside = document.querySelector(ASIDE_SELECTOR);
    const asideWidth = aside?.getBoundingClientRect().width ?? 0;
    return asideWidth + VIEWPORT_MARGIN;
  }, []);

  const clampToViewport = useCallback(
    (x: number, y: number): TracePosition => {
      const panel = panelRef.current;
      const width = panel?.offsetWidth ?? 0;
      const height = panel?.offsetHeight ?? 0;
      const leftBound = getLeftBound();
      const maxX = Math.max(leftBound, window.innerWidth - width - VIEWPORT_MARGIN);
      const maxY = Math.max(VIEWPORT_MARGIN, window.innerHeight - height - VIEWPORT_MARGIN);

      return {
        x: Math.min(Math.max(x, leftBound), maxX),
        y: Math.min(Math.max(y, VIEWPORT_MARGIN), maxY),
      };
    },
    [getLeftBound],
  );

  // Координаты ближайшего угла рабочей области к текущему центру окна.
  const snapToNearestCorner = useCallback(
    (x: number, y: number): TracePosition => {
      const panel = panelRef.current;
      const width = panel?.offsetWidth ?? 0;
      const height = panel?.offsetHeight ?? 0;
      const leftX = getLeftBound();
      const topY = VIEWPORT_MARGIN;
      const rightX = Math.max(leftX, window.innerWidth - width - VIEWPORT_MARGIN);
      const bottomY = Math.max(topY, window.innerHeight - height - VIEWPORT_MARGIN);

      const centerX = x + width / 2;
      const centerY = y + height / 2;
      // Делим рабочую область (между aside и правым краем) пополам.
      const workspaceMidX = (leftX + rightX + width) / 2;

      return {
        x: centerX < workspaceMidX ? leftX : rightX,
        y: centerY < window.innerHeight / 2 ? topY : bottomY,
      };
    },
    [getLeftBound],
  );

  const onHandlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      // Не перехватываем нажатия на кнопках внутри заголовка.
      if (event.button !== 0) return;
      if ((event.target as HTMLElement).closest("button")) return;

      const panel = panelRef.current;
      if (!panel) return;

      // Отменяем незавершённое «приклеивание», если хватаем окно снова.
      if (snapFrameRef.current !== null) {
        window.cancelAnimationFrame(snapFrameRef.current);
        snapFrameRef.current = null;
      }

      const rect = panel.getBoundingClientRect();
      pointerOffsetRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      setPosition(clampToViewport(rect.left, rect.top));
      isDraggingRef.current = true;
      setIsDragging(true);
      event.preventDefault();
    },
    [clampToViewport],
  );

  const snapToPoint = useCallback(
    (clientX: number, clientY: number) => {
      const panel = panelRef.current;
      const width = panel?.offsetWidth ?? 0;
      const height = panel?.offsetHeight ?? 0;
      const leftBound = getLeftBound();
      const leftX = leftBound;
      const rightX = Math.max(leftX, window.innerWidth - width - VIEWPORT_MARGIN);
      const topY = VIEWPORT_MARGIN;
      const bottomY = Math.max(topY, window.innerHeight - height - VIEWPORT_MARGIN);

      setPosition({
        x: clientX < window.innerWidth / 2 ? leftX : rightX,
        y: clientY < window.innerHeight / 2 ? topY : bottomY,
      });
    },
    [getLeftBound],
  );

  useEffect(() => {
    if (!isDragging) return undefined;

    const onPointerMove = (event: PointerEvent) => {
      const next = clampToViewport(
        event.clientX - pointerOffsetRef.current.x,
        event.clientY - pointerOffsetRef.current.y,
      );
      setPosition(next);
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      // Снимаем `_dragging` в этом кадре (CSS-transition снова включается на
      // текущей позиции), а переезд в угол откладываем на следующий кадр —
      // тогда смена top/left происходит уже при активном transition и
      // гарантированно анимируется во всех движках (а не «проскакивает»,
      // если бы класс снимался и позиция менялась в одном кадре).
      snapFrameRef.current = window.requestAnimationFrame(() => {
        snapFrameRef.current = window.requestAnimationFrame(() => {
          setPosition((current) =>
            current ? snapToNearestCorner(current.x, current.y) : current,
          );
        });
      });
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isDragging, clampToViewport, snapToNearestCorner]);

  // Удерживаем панель приклеенной к углу при ресайзе окна браузера и при
  // сворачивании/разворачивании навигации (меняется ширина aside header).
  // Эффект монтируется один раз: не пересобираем слушатели на каждый кадр
  // перетаскивания, иначе ResizeObserver дёргает позицию и убивает анимацию.
  useEffect(() => {
    setLeftBound(getLeftBound());

    const reSnap = () => {
      const nextLeftBound = getLeftBound();
      setLeftBound(nextLeftBound);
      // Во время перетаскивания позицией управляет курсор — не вмешиваемся.
      if (isDraggingRef.current) return;
      // Окно закрыто (нет смонтированной панели) — пересчитывать нечего,
      // иначе позиция считалась бы для нулевого размера и окно «улетело» бы.
      if (!panelRef.current) return;
      setPosition((current) =>
        current ? snapToNearestCorner(current.x, current.y) : current,
      );
    };

    window.addEventListener("resize", reSnap);

    const aside = document.querySelector(ASIDE_SELECTOR);
    // Пропускаем первый синхронный вызов наблюдателя при старте observe(),
    // чтобы не сбросить позицию сразу после открытия окна.
    let observerReady = false;
    const observer =
      aside && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (!observerReady) {
              observerReady = true;
              return;
            }
            reSnap();
          })
        : null;
    if (aside && observer) observer.observe(aside);

    return () => {
      window.removeEventListener("resize", reSnap);
      observer?.disconnect();
    };
  }, [getLeftBound, snapToNearestCorner]);

  // Отменяем отложенный кадр «приклеивания» при размонтировании.
  useEffect(
    () => () => {
      if (snapFrameRef.current !== null) {
        window.cancelAnimationFrame(snapFrameRef.current);
      }
    },
    [],
  );

  return {position, isDragging, leftBound, panelRef, onHandlePointerDown, snapToPoint};
}
