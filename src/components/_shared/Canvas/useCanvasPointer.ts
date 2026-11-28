import React from 'react';
import {canvasToImageData} from "../../../utils/canvas/helpers/imageData";
import {coordHelper} from "../../Area/canvasPosition.service";
import {CanvasPoint, CanvasProps} from "./types";
import {canvasPointFromPage, equalCanvasPoints, toCanvasEvent} from "./canvasPoint";

type PointerApi = {
    down(e: Event): void
    move(e: Event): void
    drag(e: Event): void
    up(e: Event): void
    enter(e: Event): void
    leave(e: Event): void
}

export const useCanvasPointer = (args: {
    canvasRef: React.RefObject<HTMLCanvasElement>
    ctxRef: React.MutableRefObject<CanvasRenderingContext2D | null>
    propsRef: React.MutableRefObject<CanvasProps>
    drawingRef: React.MutableRefObject<boolean>
    startEventRef: React.MutableRefObject<MouseEvent | null>
    mouseInsideRef: React.MutableRefObject<boolean>
    setDrawing: (drawing: boolean) => void
    setStartEvent: (event: MouseEvent | null) => void
    setMouseInsideCanvas: (inside: boolean) => void
}) => {
    const {
        canvasRef,
        ctxRef,
        propsRef,
        drawingRef,
        startEventRef,
        mouseInsideRef,
        setDrawing,
        setStartEvent,
        setMouseInsideCanvas,
    } = args;

    const eRef = React.useRef<CanvasPoint | null>(null);
    const preRef = React.useRef<CanvasPoint | null>(null);
    const canvasERef = React.useRef<CanvasPoint | null>(null);
    const canvasPrERef = React.useRef<CanvasPoint | null>(null);
    const requestIDRef = React.useRef<number | null>(null);
    const apiRef = React.useRef<PointerApi>({
        down() {},
        move() {},
        drag() {},
        up() {},
        enter() {},
        leave() {},
    });
    const docListener = React.useRef({
        drag(e: Event) {
            apiRef.current.drag(e);
        },
        up(e: Event) {
            apiRef.current.up(e);
        },
    });
    const canvasListener = React.useRef({
        down(e: Event) {
            apiRef.current.down(e);
        },
        move(e: Event) {
            apiRef.current.move(e);
        },
        enter(e: Event) {
            apiRef.current.enter(e);
        },
        leave(e: Event) {
            apiRef.current.leave(e);
        },
    });

    const pointEvent = (e: CanvasPoint, pre: CanvasPoint | null, drawing?: boolean) => {
        const canvas = canvasRef.current;
        const ctx = ctxRef.current;
        if (!ctx || !canvas) return;
        return toCanvasEvent(e, pre, ctx, canvas, drawing, propsRef.current.rotation);
    };

    const draw = () => {
        const e = canvasERef.current;
        if (!e) return;
        const event = pointEvent(e, canvasPrERef.current, true);
        if (!event) return;
        propsRef.current.onDraw?.(event);
    };

    const move = (canvas?: boolean) => {
        const e = canvas ? canvasERef.current : eRef.current;
        if (!e) return;
        const pre = canvas ? canvasPrERef.current : preRef.current;
        const event = pointEvent(e, pre, drawingRef.current);
        if (!event) return;
        propsRef.current.onMove?.(event);
    };

    const getCanvasRelatedEvent = (e: CanvasPoint) => {
        const canvas = canvasRef.current;
        const width = propsRef.current.width;
        const height = propsRef.current.height;
        if (!canvas || typeof width !== 'number' || typeof height !== 'number') return;
        return canvasPointFromPage(canvas, width, height, propsRef.current.rotation, e);
    };

    const onFrame = () => {
        // coordHelper2.writeln('frame');

        if (!eRef.current) return;
        const canvasPrE = canvasPrERef.current;
        const canvasE = getCanvasRelatedEvent(eRef.current);
        if (!canvasE) return;
        canvasERef.current = canvasE;

        // this.state.drawing && - не нужно но по сути так
        move(true);

        const {drawOnMove} = propsRef.current;
        if (
            !drawOnMove
            || (!equalCanvasPoints(canvasPrE, canvasE))
        ) {
            draw();
        }
        canvasPrERef.current = canvasERef.current;
    };

    const stop = () => {
        requestIDRef.current && cancelAnimationFrame(requestIDRef.current);
        requestIDRef.current = null;
    };

    const start = () => {
        // coordHelper2.writeln('start');

        if (requestIDRef.current) return;

        let prevT = 0;
        const changing = (time: number) => {
            // DRAW SPEED
            coordHelper.setText(time - prevT);
            prevT = time;

            onFrame();

            requestIDRef.current = requestAnimationFrame(changing);
        };
        requestIDRef.current = requestAnimationFrame(changing);
    };

    const mouseDown = (e: Event) => {
        e.preventDefault(); // начал делать хендлеры тач ивентов

        if (!(e instanceof MouseEvent)) return;
        const canvas = canvasRef.current;
        const ctx = ctxRef.current;
        if (!canvas || !ctx) return;

        if (propsRef.current.pointerLock) {
            canvas.requestPointerLock();
        }

        // coordHelper2.setText('');
        // coordHelper2.writeln('down');

        document.addEventListener("mouseup", docListener.current.up);
        document.addEventListener("mousemove", docListener.current.drag);
        document.addEventListener("touchend", docListener.current.up);
        document.addEventListener("touchmove", docListener.current.drag);

        eRef.current = e;
        setDrawing(true);
        setStartEvent(e);

        const event = {
            e,
            ctx,
            canvas,
            drawing: true,
            rotation: propsRef.current.rotation,
        };

        const {onDown, downProcess} = propsRef.current;

        // coordHelper2.writeln('down', event.e.offsetX, event.e.offsetY);
        onDown && onDown(event);
        downProcess && downProcess(event);

        start();

        const {onClick} = propsRef.current;
        setTimeout(() => {
            // coordHelper2.writeln('click', event.e.offsetX, event.e.offsetY);
            !drawingRef.current && onClick && onClick(event);
        }, 10);
    };

    const mouseMove = (e: Event) => {
        if (!(e instanceof MouseEvent)) return;

        if (!drawingRef.current) {
            preRef.current = eRef.current;
            eRef.current = e;

            // если просто водим мышкой

            move();
        }
    };

    const mouseDrag = (e: Event) => {
        if (!(e instanceof MouseEvent)) return;

        if (drawingRef.current) {
            const pre = eRef.current;
            preRef.current = pre;
            if (propsRef.current.pointerLock) {
                if (!pre) return;
                eRef.current = {
                    ...e,
                    pageX: pre.pageX + e.movementX,
                    pageY: pre.pageY + e.movementY,
                };
            } else {
                eRef.current = e;
            }

            // если водим при нажатии
            // в этом случае onMove срабатывает в анимации
            const {drawOnMove} = propsRef.current;
            if (drawOnMove) {
                draw();
            }
        }
    };

    const mouseUp = (e: Event) => {
        if (!(e instanceof MouseEvent)) return;

        document.removeEventListener("mouseup", docListener.current.up);
        document.removeEventListener("mousemove", docListener.current.drag);
        document.removeEventListener("touchend", docListener.current.up);
        document.removeEventListener("touchmove", docListener.current.drag);

        if (propsRef.current.pointerLock) {
            document.exitPointerLock();

            const startEvent = startEventRef.current;
            const event = startEvent && pointEvent(startEvent, e, drawingRef.current);
            event && propsRef.current.onMove?.(event);
        }

        stop();
        if (drawingRef.current) {
            setDrawing(false);
            setStartEvent(e);

            canvasPrERef.current = null;
            // this.canvasE = null;
            preRef.current = null;
            eRef.current = null;
            const canvas = canvasRef.current;
            if (canvas) {
                propsRef.current.onChange?.(canvasToImageData(canvas) ?? undefined);
            }

            const event = pointEvent(e, null, false);

            event && propsRef.current.onUp?.(event);
            event && propsRef.current.releaseProcess?.(event);

            if (!mouseInsideRef.current) {
                const {onLeaveDraw} = propsRef.current;
                onLeaveDraw?.(e);
            }
        }
    };

    const mouseEnter = (e: Event) => {
        if (!(e instanceof MouseEvent)) return;
        propsRef.current.onEnter?.(e);
    };

    const mouseLeave = (e: Event) => {
        if (!(e instanceof MouseEvent)) return;
        propsRef.current.onLeave?.(e);
    };

    apiRef.current = {
        down: mouseDown,
        move: mouseMove,
        drag: mouseDrag,
        up: mouseUp,
        enter: mouseEnter,
        leave: mouseLeave,
    };

    const attachRef = React.useRef<(canvas: HTMLCanvasElement) => () => void>(() => () => {});
    attachRef.current = (canvas) => {
        const listener = canvasListener.current;
        canvas.addEventListener("mousedown", listener.down);
        canvas.addEventListener("mousemove", listener.move);
        canvas.addEventListener("mouseenter", listener.enter);
        canvas.addEventListener("mouseleave", listener.leave);
        canvas.addEventListener("touchstart", listener.down);
        canvas.addEventListener("touchmove", listener.move);
        return () => {
            canvas.removeEventListener("mousedown", listener.down);
            canvas.removeEventListener("mousemove", listener.move);
            canvas.removeEventListener("mouseenter", listener.enter);
            canvas.removeEventListener("mouseleave", listener.leave);
            canvas.removeEventListener("touchstart", listener.down);
            canvas.removeEventListener("touchmove", listener.move);
        };
    };

    const onMouseEnter = (e: React.MouseEvent) => {
        setMouseInsideCanvas(true);

        if (!drawingRef.current) {
            const {onEnterDraw} = propsRef.current;
            onEnterDraw?.(e);
        }
    };

    const onMouseLeave = (e: React.MouseEvent) => {
        setMouseInsideCanvas(false);

        if (!drawingRef.current) {
            const {onLeaveDraw} = propsRef.current;
            onLeaveDraw?.(e);
        }
    };

    return {onMouseEnter, onMouseLeave, attachRef};
};
