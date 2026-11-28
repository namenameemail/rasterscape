import * as React from "react";
import {ButtonNumberCF} from "../../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {ButtonNumberEventData} from "../../../_shared/buttons/complex/ButtonNumber";
import {ERepeatsType, RepeatsBezierGridParams} from "../../../../store/patterns/repeating/types";
import './styles.scss';
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {WithTranslation, withTranslation} from "react-i18next";
import {AppState} from "../../../../store";
import {setRepeatsParams} from "../../../../store/patterns/repeating/actions";
import {ButtonHK} from "../../../_shared/buttons/hotkeyed/ButtonHK";
import {setStartValue} from "../../../../store/changingValues/actions";
import {getRepeatsParamsStatePathByType} from "../../../../store/patterns/repeating/helpers";
import {bezierGridNode, withBezierPoint, withGridNumber} from "./bezierGridNode";

export interface BezierGridPrimaryStateProps {

    params: RepeatsBezierGridParams | null
}

export interface BezierGridPrimaryActionProps {
    setRepeatsParams: typeof setRepeatsParams

    setStartValue(path: string, startValue: number): void

}

export interface BezierGridPrimaryOwnProps {
    patternId: string
}

export interface BezierGridPrimaryProps extends BezierGridPrimaryStateProps, BezierGridPrimaryActionProps, BezierGridPrimaryOwnProps, WithTranslation {

}

export interface BezierGridPrimaryState {

}

const percentText = (v?: unknown) => typeof v === 'number' ? v.toFixed(0) + '%' : ''
const minusText = (v?: unknown) => typeof v === 'number' ? '-' + v.toFixed(2) : ''
const minusTextInt = (v?: unknown) => typeof v === 'number' ? '-' + v.toFixed(0) : ''
const plusMinusOneText = (v?: unknown) => typeof v === 'number' ? '+' + (v - 0).toFixed(2) : ''
const plusMinusOneTextInt = (v?: unknown) => typeof v === 'number' ? '+' + (v - 0).toFixed(0) : ''
const fixedTextInt = (v?: unknown) => typeof v === 'number' ? v.toFixed(0) : ''
const fixedText = (v?: unknown) => typeof v === 'number' ? v.toFixed(2) : ''

const type = ERepeatsType.BezierGrid;

export const BezierGridPrimaryComponent: React.FC<BezierGridPrimaryProps> = (props) => {

    const {setRepeatsParams, params, patternId, setStartValue, t} = props;

    const paramsPath = React.useMemo(() => {
        return getRepeatsParamsStatePathByType(patternId, type);
    }, [patternId]);

    const handleGridParamChange = React.useCallback((data: ButtonNumberEventData) => {
        if (!params || typeof data.value !== 'number' || !data.name) return
        const next = withGridNumber(params, data.name, data.value)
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

    const changeBezierPointCoordinate = React.useCallback((point: number, coordinate: 'x' | 'y', value: number) => {
        const points = params?.bezierPoints
        const current = bezierGridNode(points, point)
        if (!params || !points || !current) return
        const nextPoint = coordinate === 'x' ? {x: value, y: current.y} : {x: current.x, y: value}
        const next = withBezierPoint(points, point, nextPoint)
        if (!next) return
        setRepeatsParams(patternId, type, {
            ...params,
            bezierPoints: next
        });

        setStartValue(`${paramsPath}.bezierPoints.${point}.${coordinate}`, value);

    }, [setRepeatsParams, setStartValue, params, patternId, paramsPath]);

    const handleBezierPointCoordinateChange = React.useCallback((data: ButtonNumberEventData) => {
        const {name, value} = data;
        if (!name || typeof value !== 'number') return
        const [pointIndex, coordinate] = name.split('.');

        changeBezierPointCoordinate(+pointIndex, coordinate === 'x' ? 'x' : 'y', value);
    }, [changeBezierPointCoordinate]);

    const gridParams = params;
    const points = gridParams?.bezierPoints
    const p0 = bezierGridNode(points, 0)
    const p1 = bezierGridNode(points, 1)
    const p2 = bezierGridNode(points, 2)
    const p3 = bezierGridNode(points, 3)
    if (!gridParams) return null

    return (
        <div className={'repeating-controls-grid-buttons'}>
            <div className={'repeating-controls-grid-buttons-row'}>
                <ButtonHK
                    path={`${paramsPath}.float`}
                    containerClassName={'repeating-button'}
                    name={"float"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.float'}
                    hkData1={patternId}
                    onClick={handleBoolParamChange}
                    selected={gridParams.float}
                >
                    {t('pattern.repeating.float')}
                </ButtonHK>
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={1}
                    to={Math.max(10, gridParams.xd)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.xd`}
                    name={"xd"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.xd'}
                    hkData1={patternId}
                    value={gridParams.xd}
                    getText={gridParams.float ? fixedText : fixedTextInt}
                    onChange={handleGridParamChange}
                />
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={1}
                    to={Math.max(10, gridParams.yd)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.yd`}
                    name={"yd"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.yd'}
                    hkData1={patternId}
                    value={gridParams.yd}
                    getText={gridParams.float ? fixedText : fixedTextInt}
                    onChange={handleGridParamChange}/>

            </div>

            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={0}
                    to={Math.max(3, gridParams.xn0)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.xn0`}
                    name={"xn0"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.xn0'}
                    hkData1={patternId}
                    value={gridParams.xn0}
                    getText={gridParams.float ? minusText : minusTextInt}
                    onChange={handleGridParamChange}/>
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={0}
                    to={Math.max(3, gridParams.yn0)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.yn0`}
                    name={"yn0"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.yn0'}
                    hkData1={patternId}
                    value={gridParams.yn0}
                    getText={gridParams.float ? minusText : minusTextInt}
                    onChange={handleGridParamChange}/>
            </div>

            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={0}
                    to={Math.max(10, gridParams.xn1)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.xn1`}
                    name={"xn1"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.xn1'}
                    hkData1={patternId}
                    value={gridParams.xn1}
                    getText={gridParams.float ? plusMinusOneText : plusMinusOneTextInt}
                    onChange={handleGridParamChange}/>
                <ButtonNumberCF
                    pres={gridParams.float ? 2 : 1}
                    from={0}
                    to={Math.max(10, gridParams.yn1)}
                    className={'repeating-button-number'}
                    integer={!gridParams.float}
                    path={`${paramsPath}.yn1`}
                    name={"yn1"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.yn1'}
                    hkData1={patternId}
                    value={gridParams.yn1}
                    getText={gridParams.float ? plusMinusOneText : plusMinusOneTextInt}
                    onChange={handleGridParamChange}/>
            </div>
            {p0 && p1 && p2 && p3 && <>
            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.0.x`}
                    name={"0.x"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={0}
                    hkData3={'x'}
                    value={p0.x}
                    pres={0}
                    from={Math.min(-1000, p0.x)}
                    to={Math.max(1100, p0.x)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.0.y`}
                    name={"0.y"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={0}
                    hkData3={'y'}
                    value={p0.y}
                    pres={0}
                    from={Math.min(-1000, p0.x)}
                    to={Math.max(1100, p0.x)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
            </div>
            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.1.x`}
                    name={"1.x"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={1}
                    hkData3={'x'}
                    value={p1.x}
                    pres={0}
                    from={Math.min(-1000, p1.x)}
                    to={Math.max(1100, p1.x)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.1.y`}
                    name={"1.y"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={1}
                    hkData3={'y'}
                    value={p1.y}
                    pres={0}
                    from={Math.min(-1000, p1.y)}
                    to={Math.max(1100, p1.y)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
            </div>
            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.2.x`}
                    name={"2.x"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={2}
                    hkData3={'x'}
                    value={p2.x}
                    pres={0}
                    from={Math.min(-1000, p1.y)}
                    to={Math.max(1100, p1.y)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.2.y`}
                    name={"2.y"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={2}
                    hkData3={'y'}
                    value={p2.y}
                    pres={0}
                    from={Math.min(-1000, p2.y)}
                    to={Math.max(1100, p2.y)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
            </div>
            <div className={'repeating-controls-grid-buttons-row'}>

                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.3.x`}
                    name={"3.x"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={3}
                    hkData3={'x'}
                    value={p3.x}
                    pres={0}
                    from={Math.min(-1000, p3.x)}
                    to={Math.max(1100, p3.x)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
                <ButtonNumberCF
                    className={'repeating-button-number'}
                    path={`${paramsPath}.bezierPoints.3.y`}
                    name={"3.y"}
                    hkLabel={'pattern.hotkeysDescription.repeating.bezier.bezierPoints'}
                    hkData1={patternId}
                    hkData2={3}
                    hkData3={'y'}
                    value={p3.y}
                    pres={0}
                    from={Math.min(-1000, p3.y)}
                    to={Math.max(1100, p3.y)}
                    getText={percentText}
                    onChange={handleBezierPointCoordinateChange}/>
            </div>
            </>}
        </div>
    );
}


const mapStateToProps: MapStateToProps<BezierGridPrimaryStateProps, BezierGridPrimaryOwnProps, AppState> = (state, {patternId}) => ({
    params: state.patterns[patternId]?.repeating?.params?.typeParams[type] || null
});

const mapDispatchToProps: MapDispatchToProps<BezierGridPrimaryActionProps, BezierGridPrimaryOwnProps> = {
    setRepeatsParams,
    setStartValue
};

export const BezierGridPrimary = connect<BezierGridPrimaryStateProps, BezierGridPrimaryActionProps, BezierGridPrimaryOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(BezierGridPrimaryComponent));