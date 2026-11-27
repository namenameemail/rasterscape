import * as React from "react";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import "../../../styles/sis2ChangeFunction.scss";
import {FxyType, Sis2Params} from "../../../store/changeFunctions/functions/fxy";
import {Sis2} from "../../_shared/canvases/WebWorkerCanvas";
import {xySis2} from "../../../store/changeFunctions/functions/_helpers";
import {FxyTypeComponentProps} from "./types";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";

export interface Sis2CFState {

}

type Sis2Key = 'end' | 'XA' | 'h' | 'cosA' | 'xN' | 'xD' | 'yN' | 'yD' | 'xdd' | 'ydd'

const range: Record<Sis2Key, [number, number]> = {
    end: [0, 1],
    XA: [-10, 10],
    h: [-600, 600],
    cosA: [0, 200],
    xN: [0, 600],
    xD: [1, 600],
    yN: [0, 600],
    yD: [1, 600],
    xdd: [-600, 600],
    ydd: [-600, 600],
};
const pres: Record<Sis2Key, number> = {
    end: 2,
    XA: 2,
    h: 0,
    cosA: 0,
    xN: 0,
    xD: 0,
    yN: 0,
    yD: 0,
    xdd: 0,
    ydd: 0,
};
const isSis2Key = (key: string): key is Sis2Key =>
    key === 'end' || key === 'XA' || key === 'h' || key === 'cosA'
    || key === 'xN' || key === 'xD' || key === 'yN' || key === 'yD'
    || key === 'xdd' || key === 'ydd'

const leftCol: Sis2Key[] = ['XA', 'h', 'cosA'];
const rightCol: Sis2Key[] = ['xN', 'yN', 'xD', 'yD', 'xdd', 'ydd'];

const Sis2CFComponent = ({params, name, functionParams, onChange}: FxyTypeComponentProps<Sis2Params>) => {
    const handleParamChange = (data?: ButtonNumberEventData) => {
        if (!data?.name || typeof data.value !== 'number') return
        const key = data.name.split('.').reverse()[0]
        if (!isSis2Key(key)) return

        const next: Sis2Params = {
            ...params,
            [key]: data.value,
        };

        const map: number[][] = [];
        const f = xySis2(next);
        for (let y = 0; y < 300; y++) {
            map[y] = [];
            for (let x = 0; x < 300; x++) {
                map[y][x] = f(x, y) / 300;
            }
        }
        next.map = map;

        onChange(next, name)
    };

    return (
        <div className={"sis2-change-function"}>

            <div className={'sis2-controls'}>
                <div className={'canvas-container'}>
                    <Sis2
                        params={params}
                        width={68}
                        height={58}/>
                </div>
                <div className={'buttons-container'}>
                    {leftCol.map(key => {
                        return (
                            <ButtonNumberCF
                                key={key}
                                value={params[key]}
                                name={`changeFunctions.${name}.typeParams.${FxyType.Sis2}.${key}`}
                                range={range[key]}
                                pres={pres[key]}
                                hkLabel={'cf.hotkeysDescription.xy.sis2.' + key}
                                hkData1={functionParams.number}
                                path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sis2}.${key}`}
                                onChange={handleParamChange}
                            />
                        );
                    })}
                </div>
            </div>
            <div className={'sis2-controls right'}>

                <div className={'buttons-container'}>
                    {rightCol.map(key => {
                        return (
                            <ButtonNumberCF
                                key={key}
                                value={params[key]}
                                name={`changeFunctions.${name}.typeParams.${FxyType.Sis2}.${key}`}
                                range={range[key]}
                                pres={pres[key]}
                                hkLabel={'cf.hotkeysDescription.xy.sis2.' + key}
                                hkData1={functionParams.number}
                                path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sis2}.${key}`}
                                onChange={handleParamChange}
                            />
                        );
                    })}

                    <ButtonNumberCF
                        value={params.end}
                        name={`changeFunctions.${name}.end`}
                        range={range.end}
                        pres={pres.end}
                        hkLabel={'cf.hotkeysDescription.xy.sis2.end'}
                        hkData1={functionParams.number}
                        path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sis2}.end`}
                        onChange={handleParamChange}
                    />
                </div>
            </div>
        </div>
    );
};

export const Sis2CF = React.memo(Sis2CFComponent);
