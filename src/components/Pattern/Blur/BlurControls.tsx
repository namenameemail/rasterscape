import {ButtonNumberCF} from "../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {BlurValue} from "../../../store/patterns/blur/types";
import './blurControls.scss';
import {withTranslation, WithTranslation} from "react-i18next";
import {blurOnce, setBlur} from "../../../store/patterns/blur/actions";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {ButtonHK} from "../../_shared/buttons/hotkeyed/ButtonHK";
import {ButtonNumberEventData} from "../../_shared/buttons/complex/ButtonNumber";

export interface BlurControlsStateProps {
    blur: BlurValue
}

export interface BlurControlsActionProps {
    setBlur(id: string, value: BlurValue): void
    blurOnce(id: string): void
}

export interface BlurControlsOwnProps {
    patternId: string
}

export interface BlurControlsProps extends BlurControlsStateProps, BlurControlsActionProps, BlurControlsOwnProps, WithTranslation {
}

const radiusRange: [number, number] = [0, 100]

const BlurControlsComponent = ({setBlur, blur, patternId, blurOnce, t}: BlurControlsProps) => {
    const handleChange = (data?: ButtonNumberEventData) => {
        if (!data || data.name !== 'radius' || typeof data.value !== 'number') return
        setBlur(patternId, {
            ...blur,
            radius: data.value
        });
    };

    const handleBlurOnce = () => {
        blurOnce(patternId);
    };

    const {radius} = blur;
    return (
        <div className={'blur-controls'}>
            <ButtonNumberCF
                integer
                pres={0}
                path={`patterns.${patternId}.blur.value.radius`}
                hkLabel={`pattern.hotkeysDescription.blur.radius`}
                hkData1={patternId}
                name={"radius"}
                value={radius}
                range={radiusRange}
                onChange={handleChange}/>
            <ButtonHK
                path={`pattern.${patternId}.blur.once`}
                hkLabel={`pattern.hotkeysDescription.blur.once`}
                hkData1={patternId}
                onClick={handleBlurOnce}
            >{t('pattern.blur.once')}</ButtonHK>
        </div>
    );
};

const mapStateToProps: MapStateToProps<BlurControlsStateProps, BlurControlsOwnProps, AppState> = (state, {patternId}) => ({
    blur: state.patterns[patternId]?.blur?.value ?? {radius: 0}
});

const mapDispatchToProps: MapDispatchToProps<BlurControlsActionProps, BlurControlsOwnProps> = {
    setBlur,
    blurOnce,
};

export const BlurControls = connect<BlurControlsStateProps, BlurControlsActionProps, BlurControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(BlurControlsComponent));
