export const isRecord = (value: unknown): value is Record<string, unknown> =>
    !!value && typeof value === 'object';

export const xyParaboloid = (centerX: number, centerY: number, kx: number, ky: number) => (x: number, y: number) =>
    Math.pow(x - centerX, 2) * kx
    + Math.pow(y - centerY, 2) * ky;

    
export const xySq = (a: number, b: number, c: number) => (x: number, y: number) => (Math.sin(x / a) * Math.cos(y / b) * c);

export const xySis2 = ({cosA, h, xN, yN, xD, yD, XA, xdd, ydd}: {
    cosA: number
    h: number
    xN: number
    yN: number
    xD: number
    yD: number
    XA: number
    xdd: number
    ydd: number
}) =>
    (x: number, y: number) => {

        const W = 300;
        const H = 300;

        const xx = x * W;
        const yy = y * H;

        const xxmW2pxdd = xx - W / 2 + xdd;
        const yymH2pydd = yy - H / 2 + ydd;

        const r = (XA * Math.sqrt(Math.pow(xxmW2pxdd, 2) + Math.pow(yymH2pydd, 2))
            + h
            + cosA * Math.cos(
                Math.sqrt(
                    Math.pow(xxmW2pxdd + xx * (xN / xD - 1), 2)
                    + Math.pow(yymH2pydd + yy * (yN / yD - 1), 2)
                )
            )) / W;


        // coordHelper.writeln(r);

        return r;
    };
