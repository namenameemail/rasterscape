import {isRecord} from "./_helpers";
import {ChangeFunctionInput, ChangeFunctionRun} from "../types";

export enum WaveType {
    Sin = 'sin',
    Saw = 'saw',
    Noise = 'noise',
    Draw = 'draw',
}

export interface SinParams {
    a: number
    t: number
    o: number
}

export interface SawParams {
    start: number
    end: number
    t: number
}


export interface NoiseParams {
    start: number
    end: number
    f: number
}

export enum DrawType {
    Center = 'center',
    Stretch = 'stretch',
}

export interface DrawCenterParams {
    drawWidth: number
    drawHeight: number
    valuesArray: Int32Array
    period: number

    offset: number
    amplitude: number

    loop: boolean
}

export interface DrawStretchParams {
    drawWidth: number
    drawHeight: number
    valuesArray: Int32Array
    period: number

    from: number
    to: number

    loop: boolean
}

export type AnyDrawWaveParams = DrawStretchParams | DrawCenterParams;

export interface DrawParams {
    type: DrawType
    typeParams: {
        [DrawType.Center]: DrawCenterParams
        [DrawType.Stretch]: DrawStretchParams
    }
}

export type AnyWaveParams = SinParams | SawParams | NoiseParams | DrawParams;

export interface WaveParams {
    type: WaveType
    typeParams: {
        [key: string]: AnyWaveParams
    }
}

export const waveInitialParams: WaveParams = {
    type: WaveType.Sin,
    typeParams: {
        [WaveType.Sin]: {
            a: 0.3,
            t: 3000,
            o: 0,
        },
        [WaveType.Saw]: {
            start: 0,
            end: 1,
            t: 3000,
        },
        [WaveType.Noise]: {
            start: 0,
            end: 1,
            f: 0.5,
        },
        [WaveType.Draw]: {
            type: DrawType.Center,
            typeParams: {
                [DrawType.Center]: {
                    drawWidth: 100,
                    drawHeight: 100,
                    valuesArray: new Int32Array(1000).fill(0),
                    period: 3000,

                    offset: 0,
                    amplitude: 1,

                    loop: true,
                },
                [DrawType.Stretch]: {
                    drawWidth: 100,
                    drawHeight: 100,
                    valuesArray: new Int32Array(1000).fill(0),
                    period: 3000,

                    from: 0,
                    to: 1,

                    loop: true,
                }
            },
        }
    },

};
export const waveParamsConfig = {}; //?

const hasNumber = (value: Record<string, unknown>, key: string) =>
    typeof value[key] === 'number';

const isDrawCenterParams = (value: unknown): value is DrawCenterParams =>
    isRecord(value)
    && value.valuesArray instanceof Int32Array
    && hasNumber(value, 'drawWidth') && hasNumber(value, 'drawHeight') && hasNumber(value, 'period')
    && hasNumber(value, 'offset') && hasNumber(value, 'amplitude')
    && typeof value.loop === 'boolean';

const isDrawStretchParams = (value: unknown): value is DrawStretchParams =>
    isRecord(value)
    && value.valuesArray instanceof Int32Array
    && hasNumber(value, 'drawWidth') && hasNumber(value, 'drawHeight') && hasNumber(value, 'period')
    && hasNumber(value, 'from') && hasNumber(value, 'to')
    && typeof value.loop === 'boolean';

export const isDrawParams = (value: unknown): value is DrawParams =>
    isRecord(value)
    && (value.type === DrawType.Center || value.type === DrawType.Stretch)
    && isRecord(value.typeParams);

export const isSinParams = (value: unknown): value is SinParams =>
    isRecord(value) && hasNumber(value, 'a') && hasNumber(value, 't') && hasNumber(value, 'o');

export const isSawParams = (value: unknown): value is SawParams =>
    isRecord(value) && hasNumber(value, 'start') && hasNumber(value, 'end') && hasNumber(value, 't');

export const isNoiseParams = (value: unknown): value is NoiseParams =>
    isRecord(value) && hasNumber(value, 'start') && hasNumber(value, 'end') && hasNumber(value, 'f');

export const isWaveParams = (value: unknown): value is WaveParams =>
    isRecord(value)
    && (value.type === WaveType.Sin || value.type === WaveType.Saw || value.type === WaveType.Noise || value.type === WaveType.Draw)
    && isRecord(value.typeParams);

interface WaveCall {
    startValue: number
    range: [number, number]
    params: AnyWaveParams | undefined
    time: number
}

interface WaveStep {
    value?: number
    prev?: {period?: number}
}

const drawWaveFunctionByType: {
    [type in DrawType]: (options: {
        startValue: number
        range: [number, number]
        params: AnyDrawWaveParams | undefined
        time: number
    }, prev?: {period?: number}) => WaveStep
} = {
    [DrawType.Center]: ({startValue, range, params, time}, _prev) => {
        if (!isDrawCenterParams(params)) return {}
        const {offset, period, loop, drawWidth, drawHeight, amplitude, valuesArray} = params;

        const t = (time % period) / period; // смещение по времени внутри цыкла в процентах %

        const i = !loop && time >= period  // если не нужно зацылить
            ? drawWidth - 1 // последний элемент в массиве
            : Math.floor(drawWidth * t) // координа в массиве

        const timeValue = i < drawWidth ? (valuesArray[i]) / drawHeight : 0; // значение соответствующее времени

        const R = range[1] - range[0]; //

        // const min = startValue - R * amplitude;
        // const max = startValue + R * amplitude;

        const newValue = startValue + timeValue * amplitude * R - offset * amplitude * R;
        // coordHelper5.setText(newValue);

        return {
            value: Math.min(Math.max(newValue, range[0]), range[1]),
        };
    },
    [DrawType.Stretch]: ({range, params, time}, _prev) => {
        if (!isDrawStretchParams(params)) return {}
        const {from, to, period, loop, drawWidth, drawHeight, valuesArray} = params;

        const amplitude = Math.abs(to - from);
        const min = Math.min(from, to);
        const inverse = to < from;

        const t = (time % period) / period; // смещение по времени внутри цыкла в процентах %

        const i = !loop && time >= period  // если не нужно зацылить
            ? drawWidth - 1 // последний элемент в массиве
            : Math.floor(drawWidth * t) // координа в массиве

        const timeValue = i < drawWidth
            ? (
                inverse
                    ? (drawHeight - valuesArray[i])
                    : valuesArray[i]
                ) / drawHeight
            : 0; // значение соответствующее времени

        const R = range[1] - range[0]; //

        // const min = startValue - R * amplitude;
        // const max = startValue + R * amplitude;

        const newValue = min * R + timeValue * amplitude * R;
        // coordHelper5.setText(newValue);

        return {
            value: Math.min(Math.max(newValue, range[0]), range[1]),
        };
    },
};

const waveFunctionByType: {
    [type in WaveType]: (options: WaveCall, prev?: {period?: number}) => WaveStep
} = {
    [WaveType.Sin]: ({startValue, range, params, time}) => {
        if (!isSinParams(params)) return {}
        return {
            value: startValue + params.a * (range[1] - range[0]) * Math.sin((time) / params.t * 2 * Math.PI + params.o * 2 * Math.PI)
        }
    },
    [WaveType.Saw]: ({startValue, range, params, time}) => {
        if (!isSawParams(params) || !params.t) return {};

        const t = (time % params.t) / params.t; // смещение по времени внутри цыкла в процентах %

        const R = range[1] - range[0];
        const S = params.start * R;
        const E = params.end * R;
        const ES = E - S;

        const d = ES * t;

        const SV = startValue - range[0];

        const start = Math.min(Math.max(SV, Math.min(S, E)), Math.max(S, E));


        let newValue = start + d;


        if (newValue < Math.min(S, E)) {
            newValue += Math.abs(ES);
        }

        if (newValue > Math.max(S, E)) {
            newValue -= Math.abs(ES);
        }

        return {value: newValue + range[0]};
    },
    [WaveType.Noise]: ({startValue, range, params, time}, prev) => {
        if (!isNoiseParams(params)) return {}
        const {start: amplitude, f} = params;
        const T = f;
        const period = Math.floor(time / T);


        // console.log(prev?.period !== period)
        if (prev?.period !== period) {
            const random = Math.random();
            // coordHelper5.setText(prev?.period, period, time);

            const min = startValue - (range[1] - range[0]) * amplitude;
            const max = startValue + (range[1] - range[0]) * amplitude;

            const newValue = Math.min(Math.max(min + random * (max - min), range[0]), range[1]);
            // coordHelper5.setText(newValue);

            return {
                value: newValue,
                prev: {
                    period,
                }
            };
        } else {
            return {
                prev: {
                    period
                }
            };
        }
    },
    [WaveType.Draw]: ({startValue, range, params, time}, prev) => {
        if (!isDrawParams(params)) return {}
        const {
            type,
            typeParams,
        } = params;

        return drawWaveFunctionByType[type](
            {startValue, range, params: typeParams[type], time}, prev
        );
    }
};

export const waveChangeFunction = (): ChangeFunctionRun => {
    let prev: {period?: number} | undefined = {};
    return ({params, range, startValue, time}: ChangeFunctionInput) => {
        if (!isWaveParams(params)) return
        const {
            value,
            prev: newPrev
        } = waveFunctionByType[params.type]({
            startValue,
            range,
            params: params.typeParams[params.type],
            time,
        }, prev);

        // coordHelper5.setText(value);

        prev = newPrev;

        return value;
    }
};
