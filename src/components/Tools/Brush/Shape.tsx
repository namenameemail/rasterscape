import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {setShapeBrushParams} from "../../../store/brush/actions";
import {BrushShapeParams, EBrushShapeType, EBrushType} from "../../../store/brush/types";
import {ECompositeOperation} from "../../../store/compositeOperations";
import {isEnum} from "../isEnum";
import {CycledToggleHK} from "../../_shared/buttons/hotkeyed/CycledToggleHK";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {SelectDrop} from "../../_shared/buttons/complex/SelectDrop";
import {compositeOperationSelectItems} from "../../../store/compositeOperations";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";
import {SelectButtonsEventData} from "../../_shared/buttons/complex/SelectButtons";
import {CycledToggleEventData} from "../../_shared/buttons/simple/CycledToggle";
import {WithTranslation, withTranslation} from "react-i18next";

export interface ShapeBrushStateProps {
    params: BrushShapeParams
}

export interface ShapeBrushActionProps {
    setShapeBrushParams: typeof setShapeBrushParams
}

export interface ShapeBrushOwnProps {
}

export interface ShapeBrushProps extends ShapeBrushStateProps, ShapeBrushActionProps, ShapeBrushOwnProps, WithTranslation {

}

const opacityRange: [number, number] = [0, 1];

const opacityValueText = (value: any) => value.toFixed(2);
const sidesRange: [number, number] = [3, 16];
const kinkRange: [number, number] = [0, 400];
const kinkValueText = (value: any) => value.toFixed(0) + '%';
const shapeTypeItems = [EBrushShapeType.Circle, EBrushShapeType.Polygon].map(value => ({value, text: value}));

const ShapeBrushComponent: React.FC<ShapeBrushProps> = (props) => {

    const {params, t, setShapeBrushParams} = props;

    const handleCompositeChange = React.useCallback((data?: SelectButtonsEventData) => {
        if (!data || !isEnum(data.value, ECompositeOperation)) return
        setShapeBrushParams({
            compositeOperation: data.value
        })
    }, [setShapeBrushParams]);

    const handleOpacityChange = React.useCallback((data?: ButtonNumberEventData) => {
        if (!data || typeof data.value !== 'number') return
        setShapeBrushParams({
            opacity: data.value
        })
    }, [setShapeBrushParams]);

    const handleParamChange = React.useCallback((data?: ButtonNumberEventData | CycledToggleEventData) => {
        if (!data) return
        if ((data.name === 'size' || data.name === 'kink') && typeof data.value === 'number') {
            setShapeBrushParams({[data.name]: data.value})
        } else if (data.name === 'shapeType' && isEnum(data.value, EBrushShapeType)) {
            setShapeBrushParams({shapeType: data.value})
        }
    }, [setShapeBrushParams]);

    const handleSidesChange = React.useCallback((data?: ButtonNumberEventData) => {
        if (!data || typeof data.value !== 'number') return
        setShapeBrushParams({
            sides: Math.round(data.value)
        })
    }, [setShapeBrushParams]);

    const compositeOperationText = React.useMemo(() => (item: any) => {
        const {value} = item;
        return t('brush.compositeOperations.' + value)
    }, [t])
    const shapeTypeText = React.useMemo(() => (item: any) => {
        const {value} = item;
        return t('brush.shapeType.' + value)
    }, [t])
    const isPolygon = params.shapeType === EBrushShapeType.Polygon

    return (
        <>
            <div className='brush-params'>

                <ButtonNumberCF
                    pres={0}
                    // valueD={100}
                    // precisionGain={0}
                    path={`brush.params.paramsByType.${EBrushType.Shape}.size`}
                    hkLabel={'brush.hotkeysDescription.size'}
                    value={params.size}
                    name={"size"}
                    onChange={handleParamChange}
                    from={0}
                    to={500}
                />

                <ButtonNumberCF
                    pres={2}
                    valueD={100}
                    precisionGain={5}
                    getText={opacityValueText}
                    path={`brush.params.paramsByType.${EBrushType.Shape}.opacity`}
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

                <CycledToggleHK
                    path={`brush.params.paramsByType.${EBrushType.Shape}.shapeType`}
                    name={"shapeType"}
                    getText={shapeTypeText}
                    value={isPolygon ? EBrushShapeType.Polygon : EBrushShapeType.Circle}
                    hkLabel={'brush.hotkeysDescription.shapeType'}
                    items={shapeTypeItems}
                    onChange={handleParamChange}/>

                {isPolygon && <>
                    <ButtonNumberCF
                        pres={0}
                        path={`brush.params.paramsByType.${EBrushType.Shape}.sides`}
                        hkLabel={'brush.hotkeysDescription.sides'}
                        value={params.sides ?? 5}
                        name={"sides"}
                        onChange={handleSidesChange}
                        range={sidesRange}/>
                    <ButtonNumberCF
                        pres={0}
                        getText={kinkValueText}
                        path={`brush.params.paramsByType.${EBrushType.Shape}.kink`}
                        hkLabel={'brush.hotkeysDescription.kink'}
                        value={params.kink ?? 100}
                        name={"kink"}
                        onChange={handleParamChange}
                        range={kinkRange}/>
                </>}

            </div>
        </>
    );
};

const mapStateToProps: MapStateToProps<ShapeBrushStateProps, {}, AppState> = state => ({
    params: state.brush.params.paramsByType[EBrushType.Shape],
});

const mapDispatchToProps: MapDispatchToProps<ShapeBrushActionProps, ShapeBrushOwnProps> = {
    setShapeBrushParams
};

export const ShapeBrush = connect<ShapeBrushStateProps, ShapeBrushActionProps, ShapeBrushOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(ShapeBrushComponent));
