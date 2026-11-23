import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {setPatternBrushParams} from "../../../store/brush/actions";
import {BrushPatternParams, EBrushType} from "../../../store/brush/types";
import {ECompositeOperation} from "../../../store/compositeOperations";
import {isEnum} from "../isEnum";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {SelectDrop} from "../../_shared/buttons/complex/SelectDrop";
import {compositeOperationSelectItems} from "../../../store/compositeOperations";
import {PatternsSelect} from "../../PatternsSelect";
import {WithTranslation, withTranslation} from "react-i18next";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";
import {SelectButtonsEventData} from "../../_shared/buttons/complex/SelectButtons";

export interface PatternBrushStateProps {
    params: BrushPatternParams
}

export interface PatternBrushActionProps {
    setPatternBrushParams(params: Partial<BrushPatternParams>): void
}

export interface PatternBrushOwnProps {

}

export interface PatternBrushProps extends PatternBrushStateProps, PatternBrushActionProps, PatternBrushOwnProps, WithTranslation {

}

const patternSizeRange: [number, number] = [0, 5];

const opacityRange: [number, number] = [0, 1];

const opacityValueText = (value: any) => value.toFixed(2);
const patternSizeValueText = (value: any) => (value * 100).toFixed(0) + '%';

const PatternBrushComponent: React.FC<PatternBrushProps> = (props) => {

    const {params, t, setPatternBrushParams} = props;

    const handlePatternChange = React.useCallback((pattern: string | string[] | null, added?: string | null) => {
        const patternId = typeof pattern === 'string' ? pattern : added
        if (typeof patternId !== 'string') return
        setPatternBrushParams({patternId});
    }, [setPatternBrushParams]);

    const handleCompositeChange = React.useCallback((data?: SelectButtonsEventData) => {
        if (!data || !isEnum(data.value, ECompositeOperation)) return
        setPatternBrushParams({
            compositeOperation: data.value
        })
    }, [setPatternBrushParams]);

    const handleOpacityChange = React.useCallback((data?: ButtonNumberEventData) => {
        if (!data || typeof data.value !== 'number') return
        setPatternBrushParams({
            opacity: data.value
        })
    }, [setPatternBrushParams]);

    const handleParamChange = React.useCallback((data?: ButtonNumberEventData) => {
        if (!data || data.name !== 'size' || typeof data.value !== 'number') return
        setPatternBrushParams({size: data.value})
    }, [setPatternBrushParams]);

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
                    path={`brush.params.paramsByType.${EBrushType.Pattern}.size`}
                    hkLabel={'brush.hotkeysDescription.patternSize'}
                    value={params.size}
                    name={"size"}
                    onChange={handleParamChange}
                    getText={patternSizeValueText}
                    range={patternSizeRange}/>

                <ButtonNumberCF
                    pres={2}
                    valueD={100}
                    precisionGain={5}
                    getText={opacityValueText}
                    path={`brush.params.paramsByType.${EBrushType.Pattern}.opacity`}
                    hkByValue={false}
                    hkLabel={'brush.hotkeysDescription.opacity'}
                    value={params.opacity}
                    name={"opacity"}
                    onChange={handleOpacityChange}
                    range={opacityRange}/>

                <SelectDrop
                    getText={compositeOperationText}
                    hkLabel={'brush.hotkeysDescription.compositeOperations'}
                    value={params.compositeOperation}
                    items={compositeOperationSelectItems}
                    onChange={handleCompositeChange}/>

            </div>

            <PatternsSelect
                name={'brushPattern'}
                hkLabel={'brush.pattern'}
                value={params.patternId ?? undefined}
                onChange={handlePatternChange}
            />
        </>
    );
};

const mapStateToProps: MapStateToProps<PatternBrushStateProps, {}, AppState> = state => ({
    params: state.brush.params.paramsByType[EBrushType.Pattern],
});

const mapDispatchToProps: MapDispatchToProps<PatternBrushActionProps, PatternBrushOwnProps> = {
    setPatternBrushParams
};

export const PatternBrush = connect<PatternBrushStateProps, PatternBrushActionProps, PatternBrushOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(PatternBrushComponent));
