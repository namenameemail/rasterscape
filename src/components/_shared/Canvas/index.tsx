import React from 'react';
import ReactDOM from 'react-dom';
import {canvasToImageData, resizeImageData} from "../../../utils/canvas/helpers/imageData";
import "../../../styles/canvas.scss";
import classNames from "classnames";
import {getOffset} from "../../../utils/offset";
import {rotate} from "../../../utils/draw";
import {RotationValue} from "../../../store/patterns/rotating/types";
import {DemonstrationSubApp} from "./Demonstration";
import _throttle from 'lodash/throttle';
import {coordHelper} from "../../Area/canvasPosition.servise";

export interface CanvasPoint {
    offsetX: number
    offsetY: number
    pageX: number
    pageY: number
    movementX?: number
    movementY?: number
}

export interface CanvasEvent {
    e: CanvasPoint
    pre?: CanvasPoint
    ctx: CanvasRenderingContext2D
    canvas: HTMLCanvasElement
    drawing?: boolean
    rotation?: RotationValue
}

const canvasStream = (canvas: HTMLCanvasElement): MediaStream | undefined => {
    if (!('captureStream' in canvas)) return
    const capture = canvas.captureStream
    if (typeof capture !== 'function') return
    const stream = capture.call(canvas, 25)
    if (!(stream instanceof MediaStream)) return
    return stream
}

export interface CanvasProps {
    name?: string
    value?: ImageData
    disabled?: boolean
    width?: number
    height?: number
    className?: string
    style?: React.CSSProperties

    children?: React.ReactNode

    rotation?: RotationValue

    pointerLock?: boolean

    drawOnMove?: boolean

    throttle?: boolean

    onDown?(e: CanvasEvent): void

    onUp?(e: CanvasEvent): void

    onDraw?(e: CanvasEvent): void

    onClick?(e: CanvasEvent): void

    onMove?(e: CanvasEvent): void

    downProcess?(e: CanvasEvent): void

    releaseProcess?(e: CanvasEvent): void

    onChange?(imageData?: ImageData): void

    onLeave?(e?: MouseEvent): void
    onEnter?(e?: MouseEvent): void

    onEnterDraw?(e?: React.MouseEvent): void

    onLeaveDraw?(e?: MouseEvent | React.MouseEvent): void

    demonstration?: boolean

    onDemonstrationUnload?(): void
}

export interface CanvasState {
    drawing: boolean
    startEvent: MouseEvent | null
    modalWindowOpen: boolean
    mouseInsideCanvas: boolean
}

export class Canvas extends React.PureComponent<CanvasProps, CanvasState> {

    canvasRef = React.createRef<HTMLCanvasElement>();
    videoRef = React.createRef<HTMLVideoElement>();
    ctx: CanvasRenderingContext2D | null = null;

    e: CanvasPoint | null = null;
    pre: CanvasPoint | null = null;
    canvasE: CanvasPoint | null = null;
    canvasPrE: CanvasPoint | null = null;

    requestID: number | null = null;

    modalWindow: Window | null = null;

    constructor(props: CanvasProps) {
        super(props);

        this.state = {
            drawing: false,
            startEvent: null,
            modalWindowOpen: false,
            mouseInsideCanvas: false,
        };
    }

    openModal = () => {
        const {width, height, name, onDemonstrationUnload} = this.props;

        const modal = window.open(``, name ?? '', `width=${width},height=${height}`);
        const canvas = this.canvasRef.current
        if (!modal || !canvas) return
        const stream = canvasStream(canvas)
        if (!stream || !name) return
        this.modalWindow = modal
        modal.onbeforeunload = onDemonstrationUnload ?? null;

        modal.document.body.style.margin = '0';

        const div = modal.document.createElement('div');
        modal.document.body.appendChild(div);

        ReactDOM.render(<DemonstrationSubApp name={name} stream={stream}/>, div);

        this.setState({
            modalWindowOpen: true,
        })
    };

    closeModal = () => {
        this.modalWindow?.close();
        this.modalWindow = null;
        this.setState({
            modalWindowOpen: false,
        })
    };

    receiveImageData = () => {
        if (this.props.value instanceof ImageData) {
            const canvas = this.canvasRef.current
            if (!canvas) return
            this.ctx = canvas.getContext("2d");
            if (!this.ctx) return

            const width = this.props.width
            const height = this.props.height
            const imgD = typeof width === 'number' && typeof height === 'number'
                && (this.props.value.width !== width || this.props.value.height !== height)
                ? resizeImageData(this.props.value, width, height)
                : this.props.value;

            this.ctx.putImageData(imgD, 0, 0);
        }
    };

    receiveImageDataT = _throttle(this.receiveImageData, 300);

    receiveImageDataThrottled = () => {
        const {throttle} = this.props;

        if (throttle) {
            this.receiveImageDataT();
        } else {
            this.receiveImageData();
        }
    };

    componentDidMount() {
        const canvas = this.canvasRef.current
        if (!canvas) return
        this.ctx = canvas.getContext("2d");

        canvas.addEventListener("mousedown", this.mouseDownHandler);
        canvas.addEventListener("mousemove", this.mouseMoveHandler);
        canvas.addEventListener("mouseenter", this.mouseEnterHandler);
        canvas.addEventListener("mouseleave", this.mouseLeaveHandler);

        canvas.addEventListener("touchstart", this.mouseDownHandler);
        canvas.addEventListener("touchmove", this.mouseMoveHandler);

        this.receiveImageData();
    }

    componentWillUnmount() {
        const canvas = this.canvasRef.current
        if (!canvas) return
        canvas.removeEventListener("mousedown", this.mouseDownHandler);
        canvas.removeEventListener("mousemove", this.mouseMoveHandler);
        canvas.removeEventListener("mouseenter", this.mouseEnterHandler);
        canvas.removeEventListener("mouseleave", this.mouseLeaveHandler);

        canvas.removeEventListener("touchstart", this.mouseDownHandler);
        canvas.removeEventListener("touchmove", this.mouseMoveHandler);

        this.modalWindow?.close();
    }

    componentDidUpdate(prevProps: CanvasProps) {
        // console.log(Object.buttons(this.props).reduce((res, key) => ({
        //     ...res,
        //     [key]: prevProps[key] !== this.props[key]
        // }), {}));
        //
        // console.log(prevProps.value !== this.props.value ||
        //     prevProps.width !== this.props.width ||
        //     prevProps.height !== this.props.height);
        if ((
            prevProps.value !== this.props.value ||
            prevProps.width !== this.props.width ||
            prevProps.height !== this.props.height
        )) {
            this.receiveImageDataThrottled();
        }

        if (!prevProps.demonstration && this.props.demonstration) {
            this.openModal();
        }
        if (prevProps.demonstration && !this.props.demonstration) {
            this.closeModal();
        }
    }

    /**
     DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN
     DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN DOWN
     * */

    private mouseDownHandler = (e: MouseEvent | TouchEvent) => {
        e.preventDefault(); // начал делать хендлеры тач ивентов

        if (!(e instanceof MouseEvent)) return
        const canvas = this.canvasRef.current
        const ctx = this.ctx
        if (!canvas || !ctx) return

        if (this.props.pointerLock) {
            canvas.requestPointerLock();
        }

        // coordHelper2.setText('');
        // coordHelper2.writeln('down');


        document.addEventListener("mouseup", this.mouseUpHandler);
        document.addEventListener("mousemove", this.mouseDragHandler);

        document.addEventListener("touchend", this.mouseUpHandler);
        document.addEventListener("touchmove", this.mouseDragHandler);

        this.e = e;
        this.setState({
            drawing: true,
            startEvent: e
        });

        const event: CanvasEvent = {
            e,
            ctx,
            canvas,
            drawing: true,
            rotation: this.props.rotation
        };

        const {onDown, downProcess} = this.props;

        // coordHelper2.writeln('down', event.e.offsetX, event.e.offsetY);
        onDown && onDown(event);
        downProcess && downProcess(event);

        this.start();

        const {onClick} = this.props;
        setTimeout(() => {


            // coordHelper2.writeln('click', event.e.offsetX, event.e.offsetY);
            !this.state.drawing && onClick && onClick(event);
        }, 10)

    };


    /**
     ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION  CYCLE ANIMATION  CYCLE
     CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE ANIMATION CYCLE
     * */

    pointEvent = (e: CanvasPoint, pre: CanvasPoint | null, drawing?: boolean): CanvasEvent | undefined => {
        const canvas = this.canvasRef.current
        if (!this.ctx || !canvas) return
        return {
            e,
            pre: pre ?? undefined,
            ctx: this.ctx,
            canvas,
            drawing,
            rotation: this.props.rotation,
        }
    };

    draw = () => {
        const e = this.canvasE;
        if (!e) return
        const event = this.pointEvent(e, this.canvasPrE, true)
        if (!event) return
        this.props.onDraw?.(event);
    };

    move = (canvas?: boolean) => {
        const e = canvas ? this.canvasE : this.e;
        if (!e) return
        const pre = canvas ? this.canvasPrE : this.pre;
        const event = this.pointEvent(e, pre, this.state.drawing)
        if (!event) return
        this.props.onMove?.(event);
    };

    equalEvents = (e1?: CanvasPoint | null, e2?: CanvasPoint | null) => {
        return e1?.offsetY === e2?.offsetY && e1?.offsetX === e2?.offsetX
    };

    onFrame = () => {
        // coordHelper2.writeln('frame');

        if (!this.e) return
        const canvasPrE = this.canvasPrE;
        const canvasE = this.getCanvasRelatedEvent(this.e);
        if (!canvasE) return
        this.canvasE = canvasE;

        // this.state.drawing && - не нужно но по сути так
        this.move(true);

        const {drawOnMove} = this.props;
        if (
            !drawOnMove
            || (!this.equalEvents(canvasPrE, canvasE))
        ) {
            this.draw();
        }
        this.canvasPrE = this.canvasE;

    };

    getCanvasRelatedEvent = (e: CanvasPoint): CanvasPoint | undefined => {
        const canvas = this.canvasRef.current
        const width = this.props.width
        const height = this.props.height
        if (!canvas || typeof width !== 'number' || typeof height !== 'number') return
        const offset = getOffset(canvas);

        const {top, left, box} = offset;
        const canvasCenter = {
            x: left + box.width / 2,
            y: top + box.height / 2
        };
        const rotatedE = rotate(
            canvasCenter.x, canvasCenter.y,
            e.pageX, e.pageY,
            this.props.rotation?.rotateDrawAreaElement
                ? this.props.rotation.angle
                : 0
        );

        return {
            ...e,
            offsetX: rotatedE.x - canvasCenter.x + width / 2,
            offsetY: rotatedE.y - canvasCenter.y + height / 2,
        };
    };

    start = () => {
        // coordHelper2.writeln('start');

        if (this.requestID) return;

        let prevT = 0;
        const changing = (time: number) => {

            // DRAW SPEED
            coordHelper.setText(time - prevT);
            prevT = time;

            this.onFrame();

            this.requestID = requestAnimationFrame(changing);
        };
        this.requestID = requestAnimationFrame(changing);

    };

    stop = () => {
        this.requestID && cancelAnimationFrame(this.requestID);
        this.requestID = null;
    };


    /**
     MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE
     DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG MOVE DRAG
     * */


    private mouseMoveHandler = (e: MouseEvent | TouchEvent) => {
        if (!(e instanceof MouseEvent)) return

        if (!this.state.drawing) {

            this.pre = this.e;
            this.e = e;

            // если просто водим мышкой

            this.move();
        }
    };

    mouseDragHandler = (e: MouseEvent | TouchEvent) => {
        if (!(e instanceof MouseEvent)) return

        if (this.state.drawing) {
            const pre = this.e;
            this.pre = pre;
            if (this.props.pointerLock) {
                if (!pre) return
                this.e = {
                    ...e,
                    pageX: pre.pageX + e.movementX,
                    pageY: pre.pageY + e.movementY,
                }
            } else {
                this.e = e
            }

            // если водим при нажатии
            // в этом случае onMove срабатывает в анимации
            const {drawOnMove} = this.props;
            if (drawOnMove) {
                this.draw();
            }

        }
    };


    /**
     UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP
     UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP UP
     * */


    private mouseUpHandler = (e: MouseEvent | TouchEvent) => {
        if (!(e instanceof MouseEvent)) return

        document.removeEventListener("mouseup", this.mouseUpHandler);
        document.removeEventListener("mousemove", this.mouseDragHandler);

        document.removeEventListener("touchend", this.mouseUpHandler);
        document.removeEventListener("touchmove", this.mouseDragHandler);

        if (this.props.pointerLock) {
            document.exitPointerLock();

            const startEvent = this.state.startEvent
            const event = startEvent && this.pointEvent(startEvent, e, this.state.drawing)
            event && this.props.onMove?.(event);
        }

        this.stop();
        if (this.state.drawing) {
            this.setState({drawing: false, startEvent: e});

            this.canvasPrE = null;
            // this.canvasE = null;
            this.pre = null;
            this.e = null;
            const canvas = this.canvasRef.current
            if (canvas) {
                this.props.onChange?.(canvasToImageData(canvas) ?? undefined);
            }

            const event = this.pointEvent(e, null, false)

            event && this.props.onUp?.(event);
            event && this.props.releaseProcess?.(event);


            if (!this.state.mouseInsideCanvas) {
                const {onLeaveDraw} = this.props;
                onLeaveDraw?.(e);
            }
        }
    };


    /**
     ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE
     LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER LEAVE ENTER
     * */

    mouseEnterHandler = (e: MouseEvent) => {

        const {onEnter} = this.props;

        onEnter?.(e);
    };

    mouseLeaveHandler = (e: MouseEvent) => {

        const {onLeave} = this.props;

        onLeave?.(e);
    };

    wrapperEnterHandler = (e: React.MouseEvent) => {
        console.log('enter');

        this.setState({mouseInsideCanvas: true});

        if (!this.state.drawing) {
            const {onEnterDraw} = this.props;

            onEnterDraw?.(e);

        }
    };

    wrapperLeaveHandler = (e: React.MouseEvent) => {
        this.setState({mouseInsideCanvas: false});

        if (!this.state.drawing) {
            const {onLeaveDraw} = this.props;

            onLeaveDraw?.(e);
        }
    };

    getImageData = (): ImageData | undefined => {
        const width = this.props.width
        const height = this.props.height
        if (!this.ctx || typeof width !== 'number' || typeof height !== 'number') return
        return this.ctx.getImageData(0, 0, width, height);
    };

    setImageData = (value: ImageData) => {
        this.ctx?.putImageData(value, 0, 0);
    };


    render() {
        const {value, width, height, className, style, children, disabled} = this.props;
        // console.log("canvas render", this.state);
        return (
            <div
                onMouseEnter={this.wrapperEnterHandler}
                onMouseLeave={this.wrapperLeaveHandler}
                style={style}
                className={classNames(className, "canvas", {
                    'disabled': disabled
                })}
            >
                <canvas
                    ref={this.canvasRef}
                    width={width || (value ? value.width : 300)}
                    height={height || (value ? value.height : 300)}/>
                {children}
            </div>
        )
    }
}
