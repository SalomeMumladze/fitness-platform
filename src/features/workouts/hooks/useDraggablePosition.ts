import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

interface Position {
  x: number;
  y: number;
}

interface DragState {
  pointerId: number;
  offsetX: number;
  offsetY: number;
}

const VIEWPORT_PADDING = 16;

export const useDraggablePosition = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);

  const [position, setPosition] = useState<Position | null>(null);

  const [isDragging, setIsDragging] = useState(false);

  const clampPosition = useCallback((next: Position): Position => {
    const rect = containerRef.current?.getBoundingClientRect();

    if (!rect) return next;

    const maxX = Math.max(
      VIEWPORT_PADDING,
      window.innerWidth - rect.width - VIEWPORT_PADDING,
    );

    const maxY = Math.max(
      VIEWPORT_PADDING,
      window.innerHeight - rect.height - VIEWPORT_PADDING,
    );

    return {
      x: Math.min(Math.max(VIEWPORT_PADDING, next.x), maxX),
      y: Math.min(Math.max(VIEWPORT_PADDING, next.y), maxY),
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!event.isPrimary || event.button !== 0) return;

    const rect = containerRef.current?.getBoundingClientRect();

    if (!rect) return;

    event.preventDefault();

    dragRef.current = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };

    event.currentTarget.setPointerCapture(event.pointerId);

    setPosition({
      x: rect.left,
      y: rect.top,
    });

    setIsDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    setPosition(
      clampPosition({
        x: event.clientX - drag.offsetX,
        y: event.clientY - drag.offsetY,
      }),
    );
  };

  const stopDragging = (event: PointerEvent<HTMLElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const resetPosition = () => {
    dragRef.current = null;
    setIsDragging(false);
    setPosition(null);
  };

  useEffect(() => {
    const handleResize = () => {
      setPosition((current) => (current ? clampPosition(current) : null));
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [clampPosition]);

  return {
    containerRef,
    position,
    isDragging,
    resetPosition,

    dragHandleProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: stopDragging,
      onPointerCancel: stopDragging,
      onLostPointerCapture: stopDragging,
    },
  };
};
