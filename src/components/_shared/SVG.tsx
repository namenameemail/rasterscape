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

const SVGComponent: React.FC<CanvasSVGProps> = (props) => {
    const elementRef = React.useRef<SVGSVGElement>(null);
    const preRef = React.useRef<MouseEvent | null>(null);
    const draggingRef = React.useRef(false);
    const propsRef = React.useRef(props);
    propsRef.current = props;

    React.useEffect(() => {
        const element = elementRef.current
        if (!element) return

        const mouseDownHandler = (e: MouseEvent) => {
            draggingRef.current = true;
            propsRef.current.onDown?.(e);
        };

        const mouseUpHandler = (e: MouseEvent) => {
            if (!draggingRef.current) return
            draggingRef.current = false;
            preRef.current = null;
            propsRef.current.onUp?.(e);
        };

        const mouseMoveHandler = (e: MouseEvent) => {
            const {onDrag, onMove} = propsRef.current;
            if (draggingRef.current) onDrag?.(e, preRef.current);
            onMove?.(e, preRef.current);
            preRef.current = e;
        };

        element.addEventListener("mousedown", mouseDownHandler);
        document.addEventListener("mouseup", mouseUpHandler);
        element.addEventListener("mousemove", mouseMoveHandler);
        return () => {
            element.removeEventListener("mousedown", mouseDownHandler);
            document.removeEventListener("mouseup", mouseUpHandler);
            element.removeEventListener("mousemove", mouseMoveHandler);
        };
    }, []);

    const {children, width, height, className, style, onScroll} = props;
    return (
        <svg
            ref={elementRef}
            width={width}
            height={height}
            className={className}
            style={style}
            onScroll={onScroll}
        >
            {children}
        </svg>
    )
};

export const SVG = React.memo(SVGComponent);
