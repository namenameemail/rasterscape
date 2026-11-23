import * as React from "react";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import "../../../styles/sis2ChangeFunction.scss";
import {FxyType, SqParams} from "../../../store/changeFunctions/functions/fxy";
import {Sq} from "../../_shared/canvases/WebWorkerCanvas";
import {xySq} from "../../../store/changeFunctions/functions/_helpers";
import {FxyTypeComponentProps} from "./types";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";

export interface SqCFState {

}

type SqKey = 'end' | 'h' | 'a' | 'b' | 'c'

const range: Record<SqKey, [number, number]> = {
    end: [0, 1],
    h: [-1, 1],
    a: [0, 2],
    b: [0, 2],
    c: [0, 1],
};
const pres: Record<SqKey, number> = {
    end: 2,
    h: 2,
    a: 3,
    b: 3,
    c: 2,
};

const isSqKey = (key: string): key is SqKey =>
    key === 'end' || key === 'h' || key === 'a' || key === 'b' || key === 'c'

export class SqCF extends React.PureComponent<FxyTypeComponentProps<SqParams>, SqCFState> {

    handleParamChange = (data?: ButtonNumberEventData) => {
        if (!data?.name || typeof data.value !== 'number') return
        const key = data.name.split('.').reverse()[0]
        if (!isSqKey(key)) return

        const params: SqParams = {
            ...this.props.params,
            [key]: data.value,
        };

        const map: number[][] = [];
        const f = xySq(params.a, params.b, params.c);
        for (let y = 0; y < 300; y++) {
            map[y] = [];
            for (let x = 0; x < 300; x++) {
                map[y][x] = f(x, y) / 300;
            }
        }
        params.map = map;

        this.props.onChange(params, this.props.name)
    };

    leftCol: SqKey[] = ['a', 'b', 'c'];
    rightCol: SqKey[] = ['h'];

    render() {
        const {params, name, functionParams} = this.props;


        return (
            <div className={"sis2-change-function"}>

                <div className={'sis2-controls'}>
                    <div className={'canvas-container'}>
                        <Sq
                            params={params}
                            width={68}
                            height={58}/>
                    </div>
                    <div className={'buttons-container'}>
                        {this.leftCol.map(key => {
                            return (
                                <ButtonNumberCF
                                    value={params[key]}
                                    name={`changeFunctions.${name}.typeParams.${FxyType.Sq}.${key}`}
                                    range={range[key]}
                                    pres={pres[key]}
                                    hkLabel={'cf.hotkeysDescription.xy.sis2.' + key}
                                    hkData1={functionParams.number}
                                    path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sq}.${key}`}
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
                                    name={`changeFunctions.${name}.typeParams.${FxyType.Sq}.${key}`}
                                    range={range[key]}
                                    pres={pres[key]}
                                    hkLabel={'cf.hotkeysDescription.xy.sis2.' + key}
                                    hkData1={functionParams.number}
                                    path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sq}.${key}`}
                                    onChange={this.handleParamChange}
                                />
                            );
                        })}

                        <ButtonNumberCF
                            value={params.end}
                            name={`changeFunctions.${name}.end`}
                            range={range.end}
                            pres={pres.end}
                            hkLabel={'cf.hotkeysDescription.xy.sq.end'}
                            hkData1={functionParams.number}
                            path={`changeFunctions.functions.${name}.params.typeParams.${FxyType.Sq}.end`}
                            onChange={this.handleParamChange}
                        />
                        
                    </div>
                </div>
            </div>
        );
    }
}
