import React, {useCallback, useEffect, useRef, useState} from 'react';
import ReactDOM from 'react-dom';
import "../../../styles/canvas.scss";
import classNames from "classnames";
import {DemonstrationSubApp} from "./Demonstration";

export interface CanvasProps {
    name?: string
    disabled?: boolean
    width?: number
    height?: number
    className?: string
    style?: React.CSSProperties

    children?: React.ReactNode




    onDown?(e: MouseEvent): void

    onUp?(e: MouseEvent): void

    onChange?(imageData?: ImageData): void

    onLeave?(e?: MouseEvent): void
    onEnter?(e?: MouseEvent): void

    onEnterDraw?(e?: React.MouseEvent): void

    onLeaveDraw?(e?: MouseEvent | React.MouseEvent): void

    demonstration?: boolean

    onDemonstrationUnload?(): void

    onCanvasRef?(canvas: HTMLCanvasElement | null): void
}

export interface CanvasState {
    drawing: boolean
    startEvent: MouseEvent | null
    modalWindowOpen: boolean
    mouseInsideCanvas: boolean
}

export const CanvasLight = React.memo(function CanvasLight(props: CanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const modalWindowRef = useRef<Window | null>(null);
    const propsRef = useRef(props);
    propsRef.current = props;

    const [drawing, setDrawing] = useState(false);
    const [, setStartEvent] = useState<MouseEvent | null>(null);
    const [, setModalWindowOpen] = useState(false);
    const [mouseInsideCanvas, setMouseInsideCanvas] = useState(false);

    const drawingRef = useRef(drawing);
    const mouseInsideCanvasRef = useRef(mouseInsideCanvas);
    drawingRef.current = drawing;
    mouseInsideCanvasRef.current = mouseInsideCanvas;

    const handleCanvasRef = useCallback((element: HTMLCanvasElement | null) => {
        canvasRef.current = element;
        propsRef.current.onCanvasRef?.(element);
    }, []);

    const openModal = () => {
        const {width, height, name, onDemonstrationUnload} = props;

        const modal = window.open(``, name ?? '', `width=${width},height=${height}`);
        const canvas = canvasRef.current
        if (!modal || !canvas || !name) return
        if (!('captureStream' in canvas)) return
        const capture = canvas.captureStream
        if (typeof capture !== 'function') return
        const stream = capture.call(canvas, 25)
        if (!(stream instanceof MediaStream)) return
        modalWindowRef.current = modal
        modal.onbeforeunload = onDemonstrationUnload ?? null;

        modal.document.body.style.margin = '0';

        const div = modal.document.createElement('div');
        modal.document.body.appendChild(div);

        ReactDOM.render(<DemonstrationSubApp name={name} stream={stream}/>, div);

        setModalWindowOpen(true);
    };

    const closeModal = () => {
        modalWindowRef.current?.close();
        modalWindowRef.current = null;
        setModalWindowOpen(false);
    };

    const prevDemonstrationRef = useRef(props.demonstration);
    useEffect(() => {
        const prev = prevDemonstrationRef.current;
        if (!prev && props.demonstration) {
            openModal();
        }
        if (prev && !props.demonstration) {
            closeModal();
        }
        prevDemonstrationRef.current = props.demonstration;
    });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return

        /**
         DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN
         DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN
         * */

        function mouseDownHandler(e: MouseEvent | TouchEvent) {
            if (!(e instanceof MouseEvent)) return
            e.preventDefault();

            document.addEventListener("mouseup", mouseUpHandler);

            setDrawing(true);
            setStartEvent(e);

            const {onDown} = propsRef.current;

            onDown?.(e);
        }


        /**
         ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION  CYCLE ANIMATION  CYCLE
         CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE
         * */

        /**
         MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE
         DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG
         * */




        /**
         UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP
         UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP
         * */


        function mouseUpHandler(e: MouseEvent | TouchEvent) {
            if (!(e instanceof MouseEvent)) return

            document.removeEventListener("mouseup", mouseUpHandler);

            // document.removeEventListener("touchend", this.mouseUpHandler);
            // document.removeEventListener("touchmove", this.mouseDragHandler);

            if (drawingRef.current) {
                setDrawing(false);
                setStartEvent(null);

                const {onChange, onUp, onLeaveDraw} = propsRef.current;

                onChange?.();

                onUp && onUp(e);

                if (!mouseInsideCanvasRef.current) {
                    onLeaveDraw?.(e);
                }
            }
        }


        /**
         ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE
         LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER
         * */

        function mouseEnterHandler(e: MouseEvent) {
            const {onEnter} = propsRef.current;
            onEnter?.(e);
        }

        function mouseLeaveHandler(e: MouseEvent) {
            const {onLeave} = propsRef.current;
            onLeave?.(e);
        }

        canvas.addEventListener("mousedown", mouseDownHandler);
        canvas.addEventListener("mouseenter", mouseEnterHandler);
        canvas.addEventListener("mouseleave", mouseLeaveHandler);

        canvas.addEventListener("touchstart", mouseDownHandler);

        return () => {
            canvas.removeEventListener("mousedown", mouseDownHandler);
            canvas.removeEventListener("mouseenter", mouseEnterHandler);
            canvas.removeEventListener("mouseleave", mouseLeaveHandler);

            // this.canvas.removeEventListener("touchstart", this.mouseDownHandler);

            modalWindowRef.current?.close();
        };
    }, []);

    const wrapperEnterHandler = (e: React.MouseEvent) => {
        setMouseInsideCanvas(true);

        if (!drawing) {
            const {onEnterDraw} = props;

            onEnterDraw?.(e);

        }
    };

    const wrapperLeaveHandler = (e: React.MouseEvent) => {
        setMouseInsideCanvas(false);

        if (!drawing) {
            const {onLeaveDraw} = props;

            onLeaveDraw?.(e);
        }
    };

    const {className, style, children, disabled} = props;
    // console.log("canvas render", this.state);
    return (
        <div
            onMouseEnter={wrapperEnterHandler}
            onMouseLeave={wrapperLeaveHandler}
            style={style}
            className={classNames(className, "canvas", {
                'disabled': disabled
            })}
        >
            <canvas
                ref={handleCanvasRef}
                // ref={this.canvasRef}
                // width={width || (value ? value.width : 300)}
                // height={height || (value ? value.height : 300)}
            />
            {children}
        </div>
    )
});
