import React from 'react';
import classNames from "classnames";
import "../../../styles/canvas.scss";
import type {CanvasProps} from "./types";
import {useCanvasPointer} from "./useCanvasPointer";
import {useCanvasSurface} from "./useCanvasSurface";

export type {CanvasEvent, CanvasPoint, CanvasProps, CanvasState} from "./types";

export interface Canvas {
    canvasRef: React.RefObject<HTMLCanvasElement>
    videoRef: React.RefObject<HTMLVideoElement>
    getImageData(): ImageData | undefined
    setImageData(value: ImageData): void
}

const CanvasComponent = React.forwardRef<Canvas, CanvasProps>(function CanvasComponent(props, ref) {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const ctxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const propsRef = React.useRef(props);
    propsRef.current = props;

    const [drawing, setDrawing] = React.useState(false);
    const [startEvent, setStartEvent] = React.useState<MouseEvent | null>(null);
    const [_modalWindowOpen, setModalWindowOpen] = React.useState(false);
    const [mouseInsideCanvas, setMouseInsideCanvas] = React.useState(false);

    const drawingRef = React.useRef(drawing);
    drawingRef.current = drawing;
    const startEventRef = React.useRef(startEvent);
    startEventRef.current = startEvent;
    const mouseInsideRef = React.useRef(mouseInsideCanvas);
    mouseInsideRef.current = mouseInsideCanvas;

    const {onMouseEnter, onMouseLeave, attachRef} = useCanvasPointer({
        canvasRef,
        ctxRef,
        propsRef,
        drawingRef,
        startEventRef,
        mouseInsideRef,
        setDrawing,
        setStartEvent,
        setMouseInsideCanvas,
    });
    const {receiveRef, modalWindowRef} = useCanvasSurface(propsRef, canvasRef, ctxRef, setModalWindowOpen);

    React.useEffect(() => {
        const canvas = canvasRef.current;
        const modalWindow = modalWindowRef.current;
        if (!canvas) return;
        ctxRef.current = canvas.getContext("2d");
        const detach = attachRef.current(canvas);
        receiveRef.current();
        return () => {
            detach();
            modalWindow?.close();
        };
    }, [attachRef, canvasRef, ctxRef, modalWindowRef, receiveRef]);

    React.useImperativeHandle(ref, () => ({
        canvasRef,
        videoRef,
        getImageData: () => {
            const {width, height} = propsRef.current;
            const ctx = ctxRef.current;
            if (!ctx || typeof width !== 'number' || typeof height !== 'number') return;
            return ctx.getImageData(0, 0, width, height);
        },
        setImageData: (value: ImageData) => {
            ctxRef.current?.putImageData(value, 0, 0);
        },
    }), [canvasRef, ctxRef, propsRef, videoRef]);

    const {value, width, height, className, style, children, disabled} = props;
    // console.log("canvas render", this.state);
    return (
        <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={style}
            className={classNames(className, "canvas", {
                'disabled': disabled
            })}
        >
            <canvas
                ref={canvasRef}
                width={width || (value ? value.width : 300)}
                height={height || (value ? value.height : 300)}/>
            {children}
        </div>
    );
});

export const Canvas = React.memo(CanvasComponent);
