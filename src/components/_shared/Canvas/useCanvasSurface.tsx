import React from 'react';
import ReactDOM from 'react-dom';
import {throttle} from "../../../utils/utils";
import {resizeImageData} from "../../../utils/canvas/helpers/imageData";
import {DemonstrationSubApp} from "./Demonstration";
import {canvasStream} from "./canvasStream";
import {CanvasProps} from "./types";

export const useCanvasSurface = (
    propsRef: React.MutableRefObject<CanvasProps>,
    canvasRef: React.RefObject<HTMLCanvasElement>,
    ctxRef: React.MutableRefObject<CanvasRenderingContext2D | null>,
    setModalWindowOpen: (open: boolean) => void,
) => {
    const modalWindowRef = React.useRef<Window | null>(null);
    const receiveRef = React.useRef<() => void>(() => {});
    const throttledRef = React.useRef(throttle(() => receiveRef.current(), 300));
    const openRef = React.useRef<() => void>(() => {});
    const closeRef = React.useRef<() => void>(() => {});
    const prevRef = React.useRef({
        value: propsRef.current.value,
        width: propsRef.current.width,
        height: propsRef.current.height,
        demonstration: propsRef.current.demonstration,
    });

    receiveRef.current = () => {
        const {value, width, height} = propsRef.current;
        if (value instanceof ImageData) {
            const canvas = canvasRef.current;
            if (!canvas) return;
            ctxRef.current = canvas.getContext("2d");
            if (!ctxRef.current) return;

            const imgD = typeof width === 'number' && typeof height === 'number'
                && (value.width !== width || value.height !== height)
                ? resizeImageData(value, width, height)
                : value;

            ctxRef.current.putImageData(imgD, 0, 0);
        }
    };

    openRef.current = () => {
        const {width, height, name, onDemonstrationUnload} = propsRef.current;
        const modal = window.open(``, name ?? '', `width=${width},height=${height}`);
        const canvas = canvasRef.current;
        if (!modal || !canvas) return;
        const stream = canvasStream(canvas);
        if (!stream || !name) return;
        modalWindowRef.current = modal;
        modal.onbeforeunload = onDemonstrationUnload ?? null;
        modal.document.body.style.margin = '0';
        const div = modal.document.createElement('div');
        modal.document.body.appendChild(div);
        ReactDOM.render(<DemonstrationSubApp name={name} stream={stream}/>, div);
        setModalWindowOpen(true);
    };

    closeRef.current = () => {
        modalWindowRef.current?.close();
        modalWindowRef.current = null;
        setModalWindowOpen(false);
    };

    React.useEffect(() => {
        const props = propsRef.current;
        const prev = prevRef.current;
        // console.log(Object.buttons(this.props).reduce((res, key) => ({
        //     ...res,
        //     [key]: prevProps[key] !== this.props[key]
        // }), {}));
        //
        // console.log(prevProps.value !== this.props.value ||
        //     prevProps.width !== this.props.width ||
        //     prevProps.height !== this.props.height);
        if ((
            prev.value !== props.value ||
            prev.width !== props.width ||
            prev.height !== props.height
        )) {
            if (props.throttle) throttledRef.current();
            else receiveRef.current();
        }

        if (!prev.demonstration && props.demonstration) {
            openRef.current();
        }
        if (prev.demonstration && !props.demonstration) {
            closeRef.current();
        }
        prevRef.current = {
            value: props.value,
            width: props.width,
            height: props.height,
            demonstration: props.demonstration,
        };
    });

    return {receiveRef, modalWindowRef};
};
