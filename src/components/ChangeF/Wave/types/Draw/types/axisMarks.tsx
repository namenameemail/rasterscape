import {ReactNode} from "react";

export type WaveTranslate = (key: string) => string

export const svgYAxisMarks = (
    width: number,
    height: number,
    y: number,
    period: number,
    step: number,
    t: WaveTranslate,
    secs?: boolean,
) => {
    const res: ReactNode[] = [];
    for (let i = step; i < period; i += step) {
        const pointX = i / period * width;
        const text = secs ? `${i / 1000}${t('utils.sec')}` : `${i}${t('utils.milliSec')}`;

        const down = y < (height / 2 + 20);
        res.push(
            <line
                x1={pointX}
                y1={y - 3}
                x2={pointX}
                y2={y + 3}
                strokeWidth={1}
                stroke={'white'}
            />
        );
        res.push(
            <text
                x={pointX + 2}
                y={down ? (y + 11) : (y - 6)}
                fontSize={9}
                fill={'white'}
            >{text}</text>
        );
    }
    return res;
};
