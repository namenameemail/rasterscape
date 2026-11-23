import * as React from "react";
import {ButtonNumberCF} from "../../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {ButtonNumberEventData} from "../../../_shared/buttons/complex/ButtonNumber";
import {ERepeatsType, RepeatsFlatGridParams} from "../../../../store/patterns/repeating/types";
import './styles.scss';
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {WithTranslation, withTranslation} from "react-i18next";
import {AppState} from "../../../../store";
import {setRepeatsParams} from "../../../../store/patterns/repeating/actions";
import {ButtonHK} from "../../../_shared/buttons/hotkeyed/ButtonHK";
import {setStartValue} from "../../../../store/changingValues/actions";
import {getRepeatsParamsStatePathByType} from "../../../../store/patterns/repeating/helpers";
import {flatGridCell, withFlatNumber} from "./flatGridCell";

export interface FlatGridPrimaryStateProps {

    params: RepeatsFlatGridParams | null
}

export interface FlatGridPrimaryActionProps {
    setRepeatsParams: typeof setRepeatsParams

    setStartValue(path: string, startValue: number): void

}

export interface FlatGridPrimaryOwnProps {
    patternId: string
}

export interface FlatGridPrimaryProps extends FlatGridPrimaryStateProps, FlatGridPrimaryActionProps, FlatGridPrimaryOwnProps, WithTranslation {

}

export interface FlatGridPrimaryState {

}

const minusText = (v?: unknown) => typeof v === 'number' ? '-' + v.toFixed(2) : ''
const minusTextInt = (v?: unknown) => typeof v === 'number' ? '-' + v.toFixed(0) : ''
const fixedTextInt = (v?: unknown) => typeof v === 'number' ? v.toFixed(0) : ''
const fixedText = (v?: unknown) => typeof v === 'number' ? v.toFixed(2) : ''

const type = ERepeatsType.FlatGrid;

export const FlatGridPrimaryComponent: React.FC<FlatGridPrimaryProps> = (props) => {

    const {setRepeatsParams, params, patternId, t} = props;

    const paramsPath = React.useMemo(() => {
        return getRepeatsParamsStatePathByType(patternId, type);
    }, [patternId]);

    const handleParamChange = React.useCallback((data: ButtonNumberEventData) => {
        if (!params || typeof data.value !== 'number' || !data.name) return
        const next = withFlatNumber(params, data.name, data.value)
        if (!next) return
        setRepeatsParams(patternId, type, next);
    }, [setRepeatsParams, params, patternId]);

    const handleBoolParamChange = React.useCallback((data?: {selected?: boolean, name?: string}) => {
        if (!params || data?.name !== 'float') return
        setRepeatsParams(patternId, type, {
            ...params,
            float: !data.selected
        })
    }, [setRepeatsParams, params, patternId]);

    const xd = flatGridCell(params, 'xd')
    const yd = flatGridCell(params, 'yd')
    const xOut = flatGridCell(params, 'xOut')
    const yOut = flatGridCell(params, 'yOut')
    if (!params || xd == null || yd == null || xOut == null || yOut == null) return null
    const gridParams = params;

    return (
        <div className={'repeating-controls-grid-buttons'}>
            <div className={'repeating-controls-grid-buttons-row'}>
                <ButtonHK
                    path={`${paramsPath}.float`}
                    containerClassName={'repeating-button'}
                    name={"float"}
                    hkLabel={'pattern.hotkeysDescription.repeating.flat.float'}
                    hkData1={patternId}
                    onClick={handleBoolParamChange}
                    selected={gridParams.float}
                >
                    {t('pattern.repeating.float')}
                </ButtonHK>
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={1}
                    to={Math.max(10, xd)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.xd`}
                    name={"xd"}
                    hkLabel={'pattern.hotkeysDescription.repeating.flat.xd'}
                    hkData1={patternId}
                    value={xd}
                    getText={gridParams.float ? fixedText : fixedTextInt}
                    onChange={handleParamChange}
                />
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={1}
                    to={Math.max(10, yd)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.yd`}
                    name={"yd"}
                    hkLabel={'pattern.hotkeysDescription.repeating.flat.yd'}
                    hkData1={patternId}
                    value={yd}
                    getText={gridParams.float ? fixedText : fixedTextInt}
                    onChange={handleParamChange}/>

            </div>

            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={0}
                    to={Math.max(3, xOut)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.xOut`}
                    name={"xOut"}
                    hkLabel={'pattern.hotkeysDescription.repeating.flat.xn0'}
                    hkData1={patternId}
                    value={xOut}
                    getText={gridParams.float ? minusText : minusTextInt}
                    onChange={handleParamChange}/>
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={0}
                    to={Math.max(3, yOut)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.yOut`}
                    name={"yOut"}
                    hkLabel={'pattern.hotkeysDescription.repeating.flat.yn0'}
                    hkData1={patternId}
                    value={yOut}
                    getText={gridParams.float ? minusText : minusTextInt}
                    onChange={handleParamChange}/>
            </div>

        </div>
    );
}


const mapStateToProps: MapStateToProps<FlatGridPrimaryStateProps, FlatGridPrimaryOwnProps, AppState> = (state, {patternId}) => ({
    params: state.patterns[patternId]?.repeating?.params?.typeParams[type] || null
});

const mapDispatchToProps: MapDispatchToProps<FlatGridPrimaryActionProps, FlatGridPrimaryOwnProps> = {
    setRepeatsParams,
    setStartValue
};

export const FlatGridPrimary = connect<FlatGridPrimaryStateProps, FlatGridPrimaryActionProps, FlatGridPrimaryOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(FlatGridPrimaryComponent));