import * as React from "react";
import {ButtonNumberCF} from "../../../_shared/buttons/hotkeyed/ButtonNumberCF";
import "../../../../styles/noiseChangeFunction.scss";
import {NoiseParams, WaveType} from "../../../../store/changeFunctions/functions/wave";
import {Noise} from "../../../_shared/canvases/WebWorkerCanvas";
import {ChangeFunctionState} from "../../../../store/changeFunctions/types";
import {ButtonNumberEventData} from "../../../_shared/buttons/complex/ButtonNumber";

export interface NoiseCFProps {
    params: NoiseParams

    name: string
    functionParams: ChangeFunctionState

    onChange(value: NoiseParams, name: string): void

}

const tRange: [number, number] = [0, 5000];

const seRange: [number, number] = [0, 1];

const NoiseCFComponent = ({params, name, functionParams, onChange}: NoiseCFProps) => {
    const handleParamChange = (data?: ButtonNumberEventData) => {
        if (!data?.name || typeof data.value !== 'number') return
        const key = data.name.split('.').reverse()[0]
        if (key !== 'start' && key !== 'end' && key !== 'f') return
        onChange({...params, [key]: data.value}, name)
    };

    return (
        <div className={"noise-change-function"}>
            <Noise
                width={68}
                height={58}
                params={params}/>
            <div className={'noise-controls'}>
                <ButtonNumberCF
                    pres={2}
                    path={`changeFunctions.functions.${name}.params.typeParams.${WaveType.Noise}.start`}
                    value={params.start}
                    hkLabel={'cf.hotkeysDescription.wave.noise.start'}
                    hkData1={functionParams.number}
                    name={`changeFunctions.${name}.start`}
                    range={seRange}
                    onChange={handleParamChange}
                />
                <ButtonNumberCF
                    pres={0}
                    precisionGain={10}
                    hkLabel={'cf.hotkeysDescription.wave.noise.f'}
                    hkData1={functionParams.number}
                    path={`changeFunctions.functions.${name}.params.typeParams.${WaveType.Noise}.f`}
                    value={params.f}
                    name={`changeFunctions.${name}.f`}
                    range={tRange}
                    onChange={handleParamChange}
                />

            </div>
        </div>
    );
};

export const NoiseCF = React.memo(NoiseCFComponent);
