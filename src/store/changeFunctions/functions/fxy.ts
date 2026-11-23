import {isRecord, xyParaboloid, xySis2, xySq} from "./_helpers";
import {patternsService} from "../../index";
import {ChangeFunctionInput, ChangeFunctionPattern, ChangeFunctionPosition} from "../types";

export enum FxyType {
    Parab = 'parab',
    Sq = 'sq',
    Sis2 = 'sis2',
    Array = 'array',
}


export interface SqParams {
    a: number
    b: number
    c: number
    h: number
    end: number
    map?: number[][]
}

export interface ParabParams {
    zd: number
    end: number
    x: number
    y: number
}

export interface Sis2Params {
    end: number
    cosA: number
    h: number
    xN: number
    yN: number
    xD: number
    yD: number
    XA: number
    xdd: number
    ydd: number
    map?: number[][]
}

export enum FxyArrayType {
    X = 'x',
    Y = 'y',
}

export interface FxyArrayCoordinateParams {
    drawWidth: number
    drawHeight: number
    valuesArray: Int32Array
    from: number
    to: number
}

export interface FxyArrayParams {
    type: FxyArrayType
    typeParams: {
        [FxyArrayType.X]: FxyArrayCoordinateParams,
        [FxyArrayType.Y]: FxyArrayCoordinateParams,
    }
}

export type AnyFxyParams = ParabParams | Sis2Params | FxyArrayParams | SqParams;

export interface FxyParams {
    type: FxyType
    typeParams: {
        [key: string]: AnyFxyParams
    }
}

export const fxyInitialParams: FxyParams = {
    type: FxyType.Parab,
    typeParams: {
        [FxyType.Parab]: {
            zd: 0,
            end: 1,
            x: 1.5,
            y: 1.5,
        },
        [FxyType.Sq]: {
            a: 0.25,
            b: 0.25,
            c: .5,
            h: 0,
            end: 1,
        },
        [FxyType.Sis2]: {
            end: 1,
            XA: 1.6,
            h: 0,
            cosA: 0,
            xN: 1,
            xD: 1,
            yN: 1,
            yD: 1,
            xdd: 0,
            ydd: 0,
        },
        [FxyType.Array]: {
            type: FxyArrayType.X,
            typeParams: {
                [FxyArrayType.X]: {
                    drawWidth: 400,
                    drawHeight: 400,
                    valuesArray: new Int32Array(1000).fill(0),
                    from: 0,
                    to: 1,
                },
                [FxyArrayType.Y]: {
                    drawWidth: 400,
                    drawHeight: 400,
                    valuesArray: new Int32Array(1000).fill(0),
                    from: 0,
                    to: 1,
                },
            }
        },
    },

};

const hasNumber = (value: Record<string, unknown>, key: string) =>
    typeof value[key] === 'number';

export const isParabParams = (value: unknown): value is ParabParams =>
    isRecord(value) && hasNumber(value, 'zd') && hasNumber(value, 'end') && hasNumber(value, 'x') && hasNumber(value, 'y');

export const isSqParams = (value: unknown): value is SqParams =>
    isRecord(value) && hasNumber(value, 'a') && hasNumber(value, 'b') && hasNumber(value, 'c') && hasNumber(value, 'h') && hasNumber(value, 'end');

export const isSis2Params = (value: unknown): value is Sis2Params =>
    isRecord(value)
    && hasNumber(value, 'end') && hasNumber(value, 'cosA') && hasNumber(value, 'h')
    && hasNumber(value, 'xN') && hasNumber(value, 'yN') && hasNumber(value, 'xD') && hasNumber(value, 'yD')
    && hasNumber(value, 'XA') && hasNumber(value, 'xdd') && hasNumber(value, 'ydd');

export const isCoordinateParams = (value: unknown): value is FxyArrayCoordinateParams =>
    isRecord(value)
    && value.valuesArray instanceof Int32Array
    && hasNumber(value, 'from') && hasNumber(value, 'to')
    && hasNumber(value, 'drawWidth') && hasNumber(value, 'drawHeight');

export const isFxyArrayParams = (value: unknown): value is FxyArrayParams =>
    isRecord(value)
    && (value.type === FxyArrayType.X || value.type === FxyArrayType.Y)
    && isRecord(value.typeParams);

export const isFxyParams = (value: unknown): value is FxyParams =>
    isRecord(value)
    && (value.type === FxyType.Parab || value.type === FxyType.Sq || value.type === FxyType.Sis2 || value.type === FxyType.Array)
    && isRecord(value.typeParams);

interface FxyCall {
    startValue: number
    range: [number, number]
    params: AnyFxyParams | undefined
    pattern?: ChangeFunctionPattern
    position: ChangeFunctionPosition
}

const fxyArrayFunctionByType: {
    [type in FxyArrayType]: (input: {
        startValue: number
        range: [number, number]
        params: FxyArrayCoordinateParams
        pattern?: ChangeFunctionPattern
        position: ChangeFunctionPosition
    }) => number | undefined
} = {
    [FxyArrayType.X]: ({range, params, pattern, position}) => {

        const {valuesArray, from, to, drawWidth, drawHeight} = params;

        const runtime = pattern && patternsService.pattern[pattern.id];
        const width = runtime?.canvasService.canvas?.width
        if (width == null) return

        const i = Math.max(Math.min(
            Math.floor(position.x / width * drawWidth),
            drawWidth - 1), 0);


        const coordinateValue = valuesArray[i] / drawHeight;

        const R = range[1] - range[0];

        const amplitude = Math.abs(to - from);
        const min = Math.min(from, to);

        const newValue = min * R + amplitude * R * coordinateValue;
        const res = Math.min(
            Math.max(
                newValue,
                range[0]
            ),
            range[1]
        );
        return res;
    },
    [FxyArrayType.Y]: ({range, params, pattern, position}) => {

        const {valuesArray, from, to, drawWidth, drawHeight} = params;

        const runtime = pattern && patternsService.pattern[pattern.id];
        const height = runtime?.canvasService.canvas?.height
        if (height == null) return

        const i = Math.max(Math.min(
            Math.floor(position.y / height * drawWidth),
            drawWidth - 1), 0);


        const coordinateValue = valuesArray[i] / drawHeight;

        const R = range[1] - range[0];

        const amplitude = Math.abs(to - from);
        const min = Math.min(from, to);

        const newValue = min * R + amplitude * R * coordinateValue;
        const res = Math.min(
            Math.max(
                newValue,
                range[0]
            ),
            range[1]
        );

        return res;
    },
};

const fxyFunctionByType: {
    [type in FxyType]: (input: FxyCall) => number | undefined
} = {
    [FxyType.Parab]: ({startValue, range, params, pattern, position}) => {

        if (!pattern || !isParabParams(params)) return;

        const {x, y, end, zd} = params;

        const f = xyParaboloid(1 / 2, 1 / 2, x, y);

        const runtime = patternsService.pattern[pattern.id];
        const canvas = runtime?.canvasService.canvas
        if (!canvas) return
        const width = canvas.width;
        const height = canvas.height;

        const xnorm = position.x / width;
        const ynorm = position.y / height;
        const znorm = f(xnorm, ynorm) + zd;

        // (range[1] - startValue) * end;

        return Math.max(
            Math.min(
                (znorm * end) * (range[1] - range[0]) + startValue,
                startValue + (range[1] - startValue) * end
            ),
            startValue
        );

    },
    [FxyType.Sq]: ({startValue, range, params, pattern, position}) => {

        if (!pattern || !isSqParams(params)) return;

        const {a, b, c, h: zd, end} = params;

        const f = xySq(a, b, c);

        const runtime = patternsService.pattern[pattern.id];
        if (!runtime) return
        const width = runtime.canvasService.canvas?.width || 0;
        const height = runtime.canvasService.canvas?.height || 0;

        const xnorm = position.x / width;
        const ynorm = position.y / height;
        const znorm = f(xnorm, ynorm) + zd;

        // (range[1] - startValue) * end;

        return Math.max(
            Math.min(
                (znorm * end) * (range[1] - range[0]) + startValue,
                startValue + (range[1] - startValue) * end
            ),
            startValue
        );

    },
    [FxyType.Sis2]: ({startValue, range, params, pattern, position}) => {

        if (!pattern || !isSis2Params(params)) return
        const {end} = params;
        const f = xySis2(params);

        const runtime = patternsService.pattern[pattern.id];
        const canvas = runtime?.canvasService.canvas
        if (!canvas) return
        const width = canvas.width;
        const height = canvas.height;

        const xnorm = position.x / width;
        const ynorm = position.y / height;
        const znorm = f(xnorm, ynorm) * end;


        return Math.max(
            Math.min(
                (znorm * end) * (range[1] - range[0]) + startValue,
                startValue + (range[1] - startValue) * end
            ),
            startValue
        );

    },
    [FxyType.Array]: ({startValue, range, params: functionParams, pattern, position}) => {

        if (!isFxyArrayParams(functionParams)) return
        const {type, typeParams} = functionParams;
        const params = typeParams[type];
        if (!isCoordinateParams(params)) return

        return fxyArrayFunctionByType[type]?.({startValue, range, params, pattern, position});

    },
};

export const fxyChangeFunction = () => {
    return ({params, range, pattern, startValue, position}: ChangeFunctionInput) => {
        if (!isFxyParams(params)) return

        return fxyFunctionByType[params.type]({
            startValue,
            range,
            params: params.typeParams[params.type],
            pattern,
            position
        })
    };
};
// VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO VIDEO
// export const xyArrayVideoFunctionByType: {
//     [type: string]: ({x, y, width, height, params}) => number
// } = {
//     [FxyArrayType.X]: ({x, y, width, height, params}) => {

//         const {valuesArray, from, to, drawWidth, drawHeight} = params as FxyArrayCoordinateParams;


//         const i = Math.floor(x / width * drawWidth);


//         const coordinateValue = valuesArray[i] / drawHeight;


//         const amplitude = Math.abs(to - from);
//         const min = Math.min(from, to);
//         // const inverse = to < from;


//         return min + amplitude * coordinateValue;
//     },
//     [FxyArrayType.Y]: ({x, y, width, height, params}) => {
//         const {valuesArray, from, to, drawWidth, drawHeight} = params as FxyArrayCoordinateParams;


//         const i = Math.floor(y / height * drawWidth);


//         const coordinateValue = valuesArray[i] / drawHeight;


//         const amplitude = Math.abs(to - from);
//         const min = Math.min(from, to);
//         const inverse = to < from;

//         const znorm = min + amplitude * coordinateValue;

//         return znorm;
//     },
// };


// export const xyVideoFunctionByType = {
//     [FxyType.Parab]: ({x, y, width, height, params}) => {

//         const {x: xk, y: yk, end, zd} = params;

//         const f = xyParaboloid(1 / 2, 1 / 2, xk, yk);


//         const xnorm = x / width;
//         const ynorm = y / height;
//         const znorm = f(xnorm, ynorm) * end + zd;

//         // (range[1] - startValue) * end;

//         return znorm;// * width;
//     },
//     [FxyType.Sis2]: ({x, y, width, height, params}) => {


//         const f = xySis2(params);


//         const xnorm = x / width;
//         const ynorm = y / height;
//         const znorm = f(xnorm, ynorm) * params.end;

//         // (range[1] - startValue) * end;

//         return znorm;// * width;
//     },
//     [FxyType.Array]: ({x, y, width, height, params: functionParams}) => {
//         const {type, typeParams} = functionParams as FxyArrayParams;
//         const params = typeParams[type];

//         return xyArrayVideoFunctionByType[type]?.({x, y, width, height, params});
//     }
// };


// export const fxyVideoChangeFunction =
//     (x, y, width, height, params: FxyParams) => {

//         return xyVideoFunctionByType[params.type]({
//             x, y, width, height,
//             params: params.typeParams[params.type]
//         });
//     };
