import './maskControls.scss';
import {withTranslation, WithTranslation} from "react-i18next";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {ButtonHK} from "../../_shared/buttons/hotkeyed/ButtonHK";
import {setMaskParams} from "../../../store/patterns/mask/actions";
import {MaskParams} from "../../../store/patterns/mask/types";
import {ButtonSelectEventData} from "../../_shared/buttons/simple/ButtonSelect";

export interface MaskControlsStateProps {
    params: MaskParams
}

export interface MaskControlsActionProps {
    setMaskParams(id: string, value: MaskParams): void
}

export interface MaskControlsOwnProps {
    patternId: string
}

export interface MaskControlsProps extends MaskControlsStateProps, MaskControlsActionProps, MaskControlsOwnProps, WithTranslation {
}

const MaskControlsComponent = ({setMaskParams, patternId, t, params}: MaskControlsProps) => {
    const handleInverseChange = (data?: ButtonSelectEventData) => {
        if (!data) return
        setMaskParams(patternId, {
            inverse: !data.selected
        });
    };

    const {inverse} = params;
    return (
        <div className={'mask-controls'}>
            <ButtonHK
                selected={inverse}
                path={`pattern.${patternId}.mask.inverse`}
                hkLabel={`pattern.hotkeysDescription.mask.inverse`}
                hkData1={patternId}
                onClick={handleInverseChange}
            >{t('pattern.mask.' + (inverse ? 'white' : 'black'))}</ButtonHK>
        </div>
    );
};

const mapStateToProps: MapStateToProps<MaskControlsStateProps, MaskControlsOwnProps, AppState> = (state, {patternId}) => ({
    params: state.patterns[patternId]?.mask?.params ?? {inverse: false}
});

const mapDispatchToProps: MapDispatchToProps<MaskControlsActionProps, MaskControlsOwnProps> = {
    setMaskParams
};

export const MaskControls = connect<MaskControlsStateProps, MaskControlsActionProps, MaskControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(MaskControlsComponent));
