import * as React from "react";
import './styles.scss';
import {useCallback} from "react";
import {ChangeFunctionState} from "../../../../../store/changeFunctions/types";
import {AnyDrawWaveParams, DrawParams, DrawType} from "../../../../../store/changeFunctions/functions/wave";
import {SelectDrop} from "../../../../_shared/buttons/complex/SelectDrop";
import {SelectButtonsEventData} from "../../../../_shared/buttons/complex/SelectButtons";
import {WithTranslation, withTranslation} from "react-i18next";
import {CenterDrawWave} from "./types/Center";
import {StretchDrawWave} from "./types/Stretch";
import {arrayToSelectItems} from "../../../../../utils/utils";


export interface WaveDrawProps extends WithTranslation {
    params: DrawParams

    name: string

    functionParams: ChangeFunctionState

    onChange(value: DrawParams, name: string): void
}

const typesSelectItems = arrayToSelectItems([DrawType.Center, DrawType.Stretch]);

export const Draw2dCF = withTranslation('common')((props: WaveDrawProps) => {

    const {params, name, functionParams, onChange, t} = props;

    const {
        type,
        typeParams,
    } = params;


    const typeText = (item?: {value?: unknown}) => {
        if (typeof item?.value !== 'string') return ''
        return t('cf.wave.draw.type.' + item.value)
    };

    const handleChange = React.useCallback((newTypeParams: AnyDrawWaveParams, _functionParams: ChangeFunctionState) => {
        onChange({
            ...params,
            typeParams: {
                ...params.typeParams,
                [type]: newTypeParams
            }
        }, name);
    }, [params, type, onChange, name]);

    const handleTypeChange = useCallback((data?: SelectButtonsEventData) => {
        if (data?.value !== DrawType.Center && data?.value !== DrawType.Stretch) return
        onChange({
            ...params,
            type: data.value
        }, name)
    }, [onChange, name, params]);

    return (
        <div className={'draw-wave-cf'}>
            <SelectDrop
                name={`cf.${name}.draw.type`}
                className={'draw-type-select'}
                getText={typeText}
                hkLabel={'cf.hotkeysDescription.wave.draw.type'}
                hkData1={params.type}
                value={params.type}
                onChange={handleTypeChange}
                items={typesSelectItems}
            />
            {type === DrawType.Center ? (
                <CenterDrawWave
                    params={typeParams[DrawType.Center]}
                    functionParams={functionParams}
                    onChange={handleChange}
                />
            ) : (
                <StretchDrawWave
                    params={typeParams[DrawType.Stretch]}
                    functionParams={functionParams}
                    onChange={handleChange}
                />
            )}
        </div>
    );
});
