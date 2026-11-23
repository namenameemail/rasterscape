
import * as React from "react";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";
import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {RotationValue} from "../../../store/patterns/rotating/types";
import './rotatingControls.scss';
import {withTranslation, WithTranslation} from "react-i18next";
import {setRotation} from "../../../store/patterns/rotating/actions";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {ButtonHK} from "../../_shared/buttons/hotkeyed/ButtonHK";
import {ButtonSelectEventData} from "../../_shared/buttons/simple/ButtonSelect";

export interface RotationControlsStateProps {
    rotation: RotationValue | undefined
}

export interface RotationControlsActionProps {
    setRotation(id: string, value: RotationValue): void
}

export interface RotationControlsOwnProps {
    patternId: string
}

export interface RotationControlsProps extends RotationControlsStateProps, RotationControlsActionProps, RotationControlsOwnProps, WithTranslation {
}

export interface RotationControlsState {

}

const angleRange: [number, number] = [0, 360]
const angleText = (value: number) => value.toFixed(0) + '°';

const offsetRange: [number, number] = [-1000, 1000]

const offsetName = (name?: string): name is 'xc' | 'yc' | 'xd' | 'yd' =>
    name === 'xc' || name === 'yc' || name === 'xd' || name === 'yd'

export class RotationControlsComponent extends React.PureComponent<RotationControlsProps, RotationControlsState> {

    handleAngleChange = (data?: ButtonNumberEventData) => {
        const {setRotation, rotation, patternId} = this.props;
        if (!rotation || !data || typeof data.value !== 'number') return
        setRotation(patternId, {...rotation, angle: data.value})
    };

    handleOffsetChange = (data?: ButtonNumberEventData) => {
        const {setRotation, rotation, patternId} = this.props;
        if (!rotation || !data || !offsetName(data.name) || typeof data.value !== 'number') return
        setRotation(patternId, {
            ...rotation, offset: {
                ...rotation.offset,
                [data.name]: data.value
            }
        })
    };

    handleRotateDrawAreaElementChange = (data?: ButtonSelectEventData) => {
        const {setRotation, rotation, patternId} = this.props;
        if (!rotation || !data) return
        setRotation(patternId, {
            ...rotation,
            rotateDrawAreaElement: !data.selected,
        })
    };

    handleMouseDown = () => {
        const {setRotation, rotation, patternId} = this.props;
        if (!rotation) return
        setRotation(patternId, {
            ...rotation,
            changing: true
        })
    };
    handleMouseUp = () => {
        const {setRotation, rotation, patternId} = this.props;
        if (!rotation) return
        setRotation(patternId, {
            ...rotation,
            changing: false
        })
    };

    render() {
        const rotation = this.props.rotation
        if (!rotation) return null
        const {angle, offset, rotateDrawAreaElement} = rotation;
        const {patternId} = this.props;
        return (
            <div className={'rotating-controls'}>
                <div className={'left'}>

                    <ButtonNumberCF
                        pres={0}
                        valueD={1}
                        range={offsetRange}
                        hkLabel={'pattern.hotkeysDescription.rotating.xc'}
                        hkData1={patternId}
                        path={`patterns.${this.props.patternId}.rotation.value.offset.xc`}
                        name={"xc"}
                        value={offset.xc}
                        onChange={this.handleOffsetChange}
                        onMouseDown={this.handleMouseDown}
                        onMouseUp={this.handleMouseUp}
                    />
                    <ButtonNumberCF
                        pres={0}
                        valueD={1}
                        range={offsetRange}
                        hkLabel={'pattern.hotkeysDescription.rotating.yc'}
                        hkData1={patternId}
                        path={`patterns.${this.props.patternId}.rotation.value.offset.yc`}
                        name={"yc"}
                        value={offset.yc}
                        onChange={this.handleOffsetChange}
                        onMouseDown={this.handleMouseDown}
                        onMouseUp={this.handleMouseUp}
                    />
                    <ButtonNumberCF
                        className={'rotating-angle'}
                        pres={0}
                        // width={140}
                        hkLabel={'pattern.hotkeysDescription.rotating.angle'}
                        hkData1={patternId}
                        path={`patterns.${this.props.patternId}.rotation.value.angle`}
                        name={"angle"}
                        value={angle}
                        range={angleRange}
                        getText={angleText}
                        onMouseDown={this.handleMouseDown}
                        onMouseUp={this.handleMouseUp}
                        valueD={1}
                        onChange={this.handleAngleChange}
                    />
                    <ButtonHK
                        selected={rotateDrawAreaElement}
                        onClick={this.handleRotateDrawAreaElementChange}
                    >view</ButtonHK>
                </div>
                <div className={'right'}>
                    <ButtonNumberCF
                        pres={0}
                        valueD={1}
                        range={offsetRange}
                        hkLabel={'pattern.hotkeysDescription.rotating.xd'}
                        hkData1={patternId}
                        path={`patterns.${this.props.patternId}.rotation.value.offset.xd`}
                        name={"xd"}
                        value={offset.xd}
                        onChange={this.handleOffsetChange}
                        onMouseDown={this.handleMouseDown}
                        onMouseUp={this.handleMouseUp}
                    />

                    <ButtonNumberCF
                        pres={0}
                        valueD={1}
                        range={offsetRange}
                        hkLabel={'pattern.hotkeysDescription.rotating.yd'}
                        hkData1={patternId}
                        path={`patterns.${this.props.patternId}.rotation.value.offset.yd`}
                        name={"yd"}
                        value={offset.yd}
                        onChange={this.handleOffsetChange}
                        onMouseDown={this.handleMouseDown}
                        onMouseUp={this.handleMouseUp}
                    />
                </div>


            </div>
        );
    }
}

const mapStateToProps: MapStateToProps<RotationControlsStateProps, RotationControlsOwnProps, AppState> = (state, {patternId}) => ({
    rotation: state.patterns[patternId]?.rotation?.value
});

const mapDispatchToProps: MapDispatchToProps<RotationControlsActionProps, RotationControlsOwnProps> = {
    setRotation,
};

export const RotationControls = connect<RotationControlsStateProps, RotationControlsActionProps, RotationControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(RotationControlsComponent));

