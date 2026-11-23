import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {setSelectBrushParams} from "../../../store/brush/actions";
import {BrushSelectParams, EBrushType} from "../../../store/brush/types";
import {ECompositeOperation} from "../../../store/compositeOperations";
import {isEnum} from "../isEnum";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {SelectDrop} from "../../_shared/buttons/complex/SelectDrop";
import {compositeOperationSelectItems} from "../../../store/compositeOperations";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";
import {SelectButtonsEventData} from "../../_shared/buttons/complex/SelectButtons";
import {WithTranslation, withTranslation} from "react-i18next";

export interface SelectBrushStateProps {
    params: BrushSelectParams
}

export interface SelectBrushActionProps {
    setSelectBrushParams: typeof setSelectBrushParams
}

export interface SelectBrushOwnProps {

}

export interface SelectBrushProps extends SelectBrushStateProps, SelectBrushActionProps, SelectBrushOwnProps, WithTranslation {

}

const patternSizeRange: [number, number] = [0, 5];

const opacityRange: [number, number] = [0, 1];

const opacityValueText = (value: any) => value.toFixed(2);
const patternSizeValueText = (value: any) => (value * 100).toFixed(0) + '%';

const SelectBrushComponent: React.FC<SelectBrushProps> = (props) => {

    const {params, t, setSelectBrushParams} = props;

    const handleCompositeChange = React.useCallback((data?: SelectButtonsEventData) => {
        if (!data || !isEnum(data.value, ECompositeOperation)) return
        setSelectBrushParams({
            compositeOperation: data.value
        })
    }, [setSelectBrushParams]);

    const handleOpacityChange = React.useCallback((data?: ButtonNumberEventData) => {
        if (!data || typeof data.value !== 'number') return
        setSelectBrushParams({
            opacity: data.value
        })
    }, [setSelectBrushParams]);

    const handleParamChange = React.useCallback((data?: ButtonNumberEventData) => {
        if (!data || data.name !== 'size' || typeof data.value !== 'number') return
        setSelectBrushParams({size: data.value})
    }, [setSelectBrushParams]);

    const compositeOperationText = React.useMemo(() => (item: any) => {
        const {value} = item;
        return t('brush.compositeOperations.' + value)
    }, [t])

    return (
        <>
            <div className='brush-params'>

                <ButtonNumberCF
                    pres={2}
                    valueD={100}
                    precisionGain={10}
                    path={`brush.params.paramsByType.${EBrushType.Select}.size`}
                    hkLabel={'brush.hotkeysDescription.size'} //!
                    value={params.size}
                    name={"size"}
                    onChange={handleParamChange}
                    getText={patternSizeValueText}
                    range={patternSizeRange}/>

                <ButtonNumberCF
                    pres={2}
                    valueD={100}
                    precisionGain={5}
                    range={opacityRange}
                    path={`brush.params.paramsByType.${EBrushType.Select}.opacity`}
                    hkLabel={'brush.hotkeysDescription.opacity'}//!
                    value={params.opacity}
                    name={"opacity"}
                    getText={opacityValueText}
                    hkByValue={false}
                    onChange={handleOpacityChange}
                />

                <SelectDrop
                    getText={compositeOperationText}
                    hkLabel={'brush.hotkeysDescription.compositeOperations'}
                    value={params.compositeOperation}
                    items={compositeOperationSelectItems}
                    onChange={handleCompositeChange}/>

            </div>

        </>
    );
};

const mapStateToProps: MapStateToProps<SelectBrushStateProps, {}, AppState> = state => ({
    params: state.brush.params.paramsByType[EBrushType.Select],
});

const mapDispatchToProps: MapDispatchToProps<SelectBrushActionProps, SelectBrushOwnProps> = {
    setSelectBrushParams
};

export const SelectBrush = connect<SelectBrushStateProps, SelectBrushActionProps, SelectBrushOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(SelectBrushComponent));
