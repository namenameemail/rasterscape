import * as React from "react";
import './styles.scss';
import {useCallback} from "react";
import {ChangeFunctionState} from "../../../../store/changeFunctions/types";
import {SelectDrop} from "../../../_shared/buttons/complex/SelectDrop";
import {SelectButtonsEventData} from "../../../_shared/buttons/complex/SelectButtons";
import {withTranslation} from "react-i18next";
import {arrayToSelectItems} from "../../../../utils/utils";
import {
    FxyArrayCoordinateParams,
    FxyArrayParams,
    FxyArrayType,
    isCoordinateParams,
} from "../../../../store/changeFunctions/functions/fxy";
import {FxyArrayCoordinates} from "./types/Coordinate";
import {FxyTypeComponentPropsWithTranslation} from "../types";


const XCoordinates = FxyArrayCoordinates('x');
const YCoordinates = FxyArrayCoordinates('y');

const typesSelectItems = arrayToSelectItems([FxyArrayType.X, FxyArrayType.Y]);

export const FxyArrayCF = withTranslation('common')((props: FxyTypeComponentPropsWithTranslation<FxyArrayParams>) => {

    const {params, name, functionParams, onChange, t} = props;

    const {
        type,
        typeParams,
    } = params;


    const typeText = (item?: {value?: unknown}) => {
        if (typeof item?.value !== 'string') return ''
        return t('cf.xy.array.type.' + item.value)
    };

    const handleChange = React.useCallback((newTypeParams: FxyArrayCoordinateParams, _functionParams: ChangeFunctionState) => {
        onChange({
            ...params,
            typeParams: {
                ...params.typeParams,
                [type]: newTypeParams
            }
        }, name);
    }, [params, type, onChange, name]);

    const handleTypeChange = useCallback((data?: SelectButtonsEventData) => {
        if (data?.value !== FxyArrayType.X && data?.value !== FxyArrayType.Y) return
        onChange({
            ...params,
            type: data.value
        }, name)
    }, [onChange, name, params]);

    const xParams = typeParams[FxyArrayType.X]
    const yParams = typeParams[FxyArrayType.Y]

    return (
        <div className={'fxy-array'}>
            <SelectDrop
                name={`cf.${name}.array.type`}
                className={'fxy-array-type-select'}
                getText={typeText}
                hkLabel={'cf.hotkeysDescription.wave.draw.type'}
                hkData1={params.type}
                value={params.type}
                onChange={handleTypeChange}
                items={typesSelectItems}
            />
            {type === FxyArrayType.X && isCoordinateParams(xParams) &&
            <XCoordinates
                params={xParams}
                functionParams={functionParams}
                onChange={handleChange}
            />}
            {type === FxyArrayType.Y && isCoordinateParams(yParams) &&
            <YCoordinates
                params={yParams}
                functionParams={functionParams}
                onChange={handleChange}
            />}
        </div>
    );
});
