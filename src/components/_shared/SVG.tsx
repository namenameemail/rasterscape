import React from 'react';

export interface CanvasSVGProps {
    children?: React.ReactNode
    width?: number
    height?: number
    className?: string
    style?: any

    onDrag?(e: MouseEvent, pre: MouseEvent | null): void

    onMove?(e: MouseEvent, pre: MouseEvent | null): void

    onDown?(e: MouseEvent): void

    onUp?(e: MouseEvent): void
    onScroll?(e: React.UIEvent<SVGSVGElement>): void
}

export interface CanvasSVGState {
    dragging: boolean
}

export class SVG extends React.PureComponent<CanvasSVGProps, CanvasSVGState> {

    elementRef: React.RefObject<SVGSVGElement>;
    pre: MouseEvent | null;

    constructor(props: CanvasSVGProps) {
        super(props);

        this.state = {
            dragging: false
        };

        this.elementRef = React.createRef<SVGSVGElement>();
        this.pre = null;
    }

    componentDidMount() {
        const element = this.elementRef.current
        if (!element) return
        element.addEventListener("mousedown", this.mouseDownHandler);
        document.addEventListener("mouseup", this.mouseUpHandler);
        element.addEventListener("mousemove", this.mouseMoveHandler);
    }

    private mouseDownHandler = (e: MouseEvent) => {
        this.setState({dragging: true});

        const {onDown} = this.props;

        onDown && onDown(e);
    };

    private mouseUpHandler = (e: MouseEvent) => {
        if (this.state.dragging) {
            this.setState({dragging: false});

            this.pre = null;
            const {onUp} = this.props;

            onUp && onUp(e);
        }
    };

    private mouseMoveHandler = (e: MouseEvent) => {
        const {onDrag, onMove} = this.props;

        this.state.dragging && onDrag && onDrag(e, this.pre);

        onMove && onMove(e, this.pre);

        this.pre = e;
    };

    render() {
        const {children, width, height, className, style, onScroll} = this.props;
        return (
            <svg
                ref={this.elementRef}
                width={width}
                height={height}
                className={className}
                style={style}
                onScroll={onScroll}
            >
                {children}
            </svg>
        )
    }
}