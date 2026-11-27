import * as React from "react";
import {bindDrawFunctions} from "../../../utils/bezier";

export interface CanvasDrawArgs {
    canvas: HTMLCanvasElement
    context: CanvasRenderingContext2D | null
    drawFunctions: ReturnType<typeof bindDrawFunctions> | undefined
}

export interface CanvasByDrawFunctionProps {
    width: number
    height: number
    children(args: CanvasDrawArgs): React.ReactNode
}

export const CanvasByDrawFunction: React.FC<CanvasByDrawFunctionProps> = (props) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const drawFunctionsRef = React.useRef<ReturnType<typeof bindDrawFunctions> | undefined>(undefined);
    const propsRef = React.useRef(props);
    propsRef.current = props;

    const draw = React.useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return
        const context = canvas.getContext("2d");
        propsRef.current.children({canvas, context, drawFunctions: drawFunctionsRef.current});
    }, []);

    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return
        drawFunctionsRef.current = bindDrawFunctions(canvas);
    }, []);

    React.useEffect(() => {
        draw();
    });

    const {width = 120, height = 100} = props;
    return (
        <canvas
            className={"canvas-by-draw-function"}
            width={width}
            height={height}
            ref={canvasRef}/>
    );
};
