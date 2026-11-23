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

export class Sis2CF extends React.PureComponent<FxyTypeComponentProps<Sis2Params>, Sis2CFState> {

    handleParamChange = (data?: ButtonNumberEventData) => {
        if (!data?.name || typeof data.value !== 'number') return
        const key = data.name.split('.').reverse()[0]
        if (!isSis2Key(key)) return

        const params: Sis2Params = {
            ...this.props.params,
            [key]: data.value,
        };

        const map: number[][] = [];
        const f = xySis2(params);
        for (let y = 0; y < 300; y++) {
            map[y] = [];
            for (let x = 0; x < 300; x++) {
                map[y][x] = f(x, y) / 300;
            }
        }
        params.map = map;

        this.props.onChange(params, this.props.name)
    };

    leftCol: Sis2Key[] = ['XA', 'h', 'cosA'];
    rightCol: Sis2Key[] = ['xN', 'yN', 'xD', 'yD', 'xdd', 'ydd'];

    render() {
        const {params, name, functionParams} = this.props;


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
                        {this.leftCol.map(key => {
                            return (
                                <ButtonNumberCF
                                    value={params[key]}
                                    name={`changeFunctions.${name}.typeParams.${FxyType.Sis2}.${key}`}
                                    range={range[key]}
                                    pres={pres[key]}
                                    hkLabel={'cf.hotkeysDescription.xy.sis2.' + key}
                                    hkData1={functionParams.number}
                                    path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sis2}.${key}`}
                                    onChange={this.handleParamChange}
                                />
                            );
                        })}
                    </div>
                </div>
                <div className={'sis2-controls right'}>

                    <div className={'buttons-container'}>
                        {this.rightCol.map(key => {
                            return (
                                <ButtonNumberCF
                                    value={params[key]}
                                    name={`changeFunctions.${name}.typeParams.${FxyType.Sis2}.${key}`}
                                    range={range[key]}
                                    pres={pres[key]}
                                    hkLabel={'cf.hotkeysDescription.xy.sis2.' + key}
                                    hkData1={functionParams.number}
                                    path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sis2}.${key}`}
                                    onChange={this.handleParamChange}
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
                            onChange={this.handleParamChange}
                        />
                    </div>
                </div>
            </div>
        );
    }
}
