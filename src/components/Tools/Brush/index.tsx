import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {BrushParams, BrushPatternParams, BrushSelectParams, BrushShapeParams, EBrushType} from "../../../store/brush/types";
import {
    setBrushType,
    setShapeBrushParams,
    setPatternBrushParams,
    setSelectBrushParams
} from "../../../store/brush/actions";
import {SelectButtons, SelectButtonsEventData} from "../../_shared/buttons/complex/SelectButtons";
import "../../../styles/patternSelectButton.scss"
import '../../../styles/brush.scss'
import {withTranslation, WithTranslation} from "react-i18next";
import {brushTypeSelectItems} from "../../../store/brush/helpers";
import {PatternBrush} from "./Pattern";
import {SelectBrush} from "./Select";
import {ShapeBrush} from "./Shape";
import {isEnum} from "../isEnum";

export interface BrushStateProps {
    params: BrushParams
}

export interface BrushActionProps {
    setBrushType(brushType: EBrushType): void
    setShapeBrushParams(params: Partial<BrushShapeParams>): void
    setSelectBrushParams(params: Partial<BrushSelectParams>): void
    setPatternBrushParams(params: Partial<BrushPatternParams>): void
}

export interface BrushOwnProps {

}

export interface BrushProps extends BrushStateProps, BrushActionProps, BrushOwnProps, WithTranslation {

}

const BrushParamsComponentByType = {
    [EBrushType.Pattern]: PatternBrush,
    [EBrushType.Select]: SelectBrush,
    [EBrushType.Shape]: ShapeBrush,
};

const BrushComponent: React.FunctionComponent<BrushProps> = React.memo((props) => {

    const {params, t, setBrushType} = props;

    const handleTypeChange = React.useCallback((data?: SelectButtonsEventData) => {
        if (!data || !isEnum(data.value, EBrushType)) return
        setBrushType(data.value)
    }, [setBrushType]);

    const selectTypeText = React.useMemo(() =>
        (item: any) => {
            const {text} = item;
            return t(`brushTypes.${text.toLowerCase()}`)
        }, [t]);

    const BrushParamsComponent = BrushParamsComponentByType[params.brushType];
    return (
        <div className='brush-tool'>
            <SelectButtons
                name={'brushType'}
                hkLabel={'brush.type'}
                value={params.brushType}
                getText={selectTypeText}
                items={brushTypeSelectItems}
                onChange={handleTypeChange}
            />
            {BrushParamsComponent && (
                <BrushParamsComponent/>
            )}
        </div>
    );
});

BrushComponent.displayName = 'BrushComponent';


const mapStateToProps: MapStateToProps<BrushStateProps, BrushOwnProps, AppState> = state => ({
    params: state.brush.params,
});

const mapDispatchToProps: MapDispatchToProps<BrushActionProps, BrushOwnProps> = {
    setBrushType,
    setShapeBrushParams,
    setSelectBrushParams,
    setPatternBrushParams,
};

export const Brush = connect<BrushStateProps, BrushActionProps, BrushOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(BrushComponent));