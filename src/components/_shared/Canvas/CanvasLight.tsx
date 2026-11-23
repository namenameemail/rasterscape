import React from 'react';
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

export class CanvasLight extends React.PureComponent<CanvasProps, CanvasState> {

    canvas: HTMLCanvasElement | null = null;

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

    handleCanvasRef = (element: HTMLCanvasElement | null) => {
        this.canvas = element;
        this.props.onCanvasRef?.(element);
    };

    openModal = () => {
        const {width, height, name, onDemonstrationUnload} = this.props;

        const modal = window.open(``, name ?? '', `width=${width},height=${height}`);
        const canvas = this.canvas
        if (!modal || !canvas || !name) return
        if (!('captureStream' in canvas)) return
        const capture = canvas.captureStream
        if (typeof capture !== 'function') return
        const stream = capture.call(canvas, 25)
        if (!(stream instanceof MediaStream)) return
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

    componentDidMount() {
        if (!this.canvas) return

        this.canvas.addEventListener("mousedown", this.mouseDownHandler);
        this.canvas.addEventListener("mouseenter", this.mouseEnterHandler);
        this.canvas.addEventListener("mouseleave", this.mouseLeaveHandler);

        this.canvas.addEventListener("touchstart", this.mouseDownHandler);

    }

    componentWillUnmount() {
        if (!this.canvas) return
        this.canvas.removeEventListener("mousedown", this.mouseDownHandler);
        this.canvas.removeEventListener("mouseenter", this.mouseEnterHandler);
        this.canvas.removeEventListener("mouseleave", this.mouseLeaveHandler);

        // this.canvas.removeEventListener("touchstart", this.mouseDownHandler);

        this.modalWindow?.close();
    }

    componentDidUpdate(prevProps: CanvasProps) {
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
        if (!(e instanceof MouseEvent)) return
        e.preventDefault();

        document.addEventListener("mouseup", this.mouseUpHandler);

        this.setState({
            drawing: true,
            startEvent: e
        });

        const {onDown} = this.props;

        onDown?.(e);
    };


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


    private mouseUpHandler = (e: MouseEvent | TouchEvent) => {
        if (!(e instanceof MouseEvent)) return

        document.removeEventListener("mouseup", this.mouseUpHandler);

        // document.removeEventListener("touchend", this.mouseUpHandler);
        // document.removeEventListener("touchmove", this.mouseDragHandler);

        if (this.state.drawing) {
            this.setState({drawing: false, startEvent: null});

            const {onChange} = this.props;

            onChange?.();

            const {onUp} = this.props;

            onUp && onUp(e);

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



    render() {
        const {className, style, children, disabled} = this.props;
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
                    ref={this.handleCanvasRef}
                    // ref={this.canvasRef}
                    // width={width || (value ? value.width : 300)}
                    // height={height || (value ? value.height : 300)}
                />
                {children}
            </div>
        )
    }
}
