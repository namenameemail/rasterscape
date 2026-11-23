import * as React from "react";
import {CrossSelectData} from "../BezierGrid/BezierGridRepeatsSVGUI";
import {ERepeatsType, RepeatsFlatGridParams} from "../../../../store/patterns/repeating/types";
import './styles.scss';
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {WithTranslation, withTranslation} from "react-i18next";
import {AppState} from "../../../../store";
import {setRepeatsParams} from "../../../../store/patterns/repeating/actions";
import {setStartValue} from "../../../../store/changingValues/actions";
import {getRepeatsParamsStatePathByType} from "../../../../store/patterns/repeating/helpers";
import {FlatGridRepeatsSVGUI} from "./FlatGridRepeatsSVGUI";
import {flatGridCell, withFlatNumber} from "./flatGridCell";

export interface FlatGridSecondaryStateProps {

    params: RepeatsFlatGridParams | null
}

export interface FlatGridSecondaryActionProps {
    setRepeatsParams: typeof setRepeatsParams

    setStartValue(path: string, startValue: number): void

}

export interface FlatGridSecondaryOwnProps {
    patternId: string
}

export interface FlatGridSecondaryProps extends FlatGridSecondaryStateProps, FlatGridSecondaryActionProps, FlatGridSecondaryOwnProps, WithTranslation {

}

const type = ERepeatsType.FlatGrid;

export const FlatGridSecondaryComponent: React.FC<FlatGridSecondaryProps> = (props) => {

    const {setRepeatsParams, params, patternId, setStartValue} = props;

    const paramsPath = React.useMemo(() => {
        return getRepeatsParamsStatePathByType(patternId, type);
    }, [patternId]);


    const handleParamChangeFromSVG = React.useCallback((param: keyof RepeatsFlatGridParams, value: unknown) => {
        if (!params || typeof value !== 'number') return
        const next = withFlatNumber(params, param, value)
        if (!next) return
        setRepeatsParams(patternId, type, next);
        setStartValue(`${paramsPath}.${param}`, value);
    }, [setRepeatsParams, params, patternId, paramsPath, setStartValue]);


    const handleCrossChangeFromSVG = React.useCallback((data: CrossSelectData) => {
        const {
            xn0,
            yn0,
            xn1,
            yn1,
        } = data;

        xn0 !== undefined && setStartValue(`${paramsPath}.xn1`, xn0);
        yn0 !== undefined && setStartValue(`${paramsPath}.xn1`, yn0);
        xn1 !== undefined && setStartValue(`${paramsPath}.xn1`, xn1);
        yn1 !== undefined && setStartValue(`${paramsPath}.xn1`, yn1);

    }, [setStartValue, paramsPath]);

    const xd = flatGridCell(params, 'xd')
    const yd = flatGridCell(params, 'yd')
    const xOut = flatGridCell(params, 'xOut')
    const yOut = flatGridCell(params, 'yOut')
    if (!params || xd == null || yd == null || xOut == null || yOut == null) return null
    const gridParams = params;

    return (
        <FlatGridRepeatsSVGUI
            float={gridParams.float}
            xd={xd}
            yd={yd}
            xOut={xOut}
            yOut={yOut}
            onParamChange={handleParamChangeFromSVG}
            onCrossSelect={handleCrossChangeFromSVG}
        />
    );
}


const mapStateToProps: MapStateToProps<FlatGridSecondaryStateProps, FlatGridSecondaryOwnProps, AppState> = (state, {patternId}) => ({
    params: state.patterns[patternId]?.repeating?.params?.typeParams[type] || null
});

const mapDispatchToProps: MapDispatchToProps<FlatGridSecondaryActionProps, FlatGridSecondaryOwnProps> = {
    setRepeatsParams,
    setStartValue
};

export const FlatGridSecondary = connect<FlatGridSecondaryStateProps, FlatGridSecondaryActionProps, FlatGridSecondaryOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(FlatGridSecondaryComponent));
