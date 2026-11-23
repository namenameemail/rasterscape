import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../store";
import {setSelectToolParams} from "../../store/selectTool/actions";
import {ECurveType, ESelectionMode, SelectToolParams} from "../../store/selectTool/types";
import {isEnum} from "./isEnum";
import {SelectDrop} from "../_shared/buttons/complex/SelectDrop";
import {createSelector} from "reselect";
import {ButtonNumberCF} from "../_shared/buttons/hotkeyed/ButtonNumberCF";
import {SelectButtons} from "../_shared/buttons/complex/SelectButtons";
import {withTranslation, WithTranslation} from "react-i18next";
import '../../styles/selectTool.scss';
import {ButtonHK} from "../_shared/buttons/hotkeyed/ButtonHK";
import {ButtonSelectEventData} from "../_shared/buttons/simple/ButtonSelect";
import {ButtonNumberEventData} from "../_shared/buttons/complex/ButtonNumber";
import {SelectButtonsEventData} from "../_shared/buttons/complex/SelectButtons";
import {ParamConfig} from "../_shared/Params.types";

export interface SelectToolStateProps {

    paramsConfigMap: {
        [key: string]: ParamConfig
    }
    paramsConfig: object
    paramsValue: SelectToolParams
}

export interface SelectToolActionProps {
    setSelectToolParams(params: SelectToolParams): void
}

export interface SelectToolOwnProps {

}

export interface SelectToolProps extends SelectToolStateProps, SelectToolActionProps, SelectToolOwnProps, WithTranslation {

}

class SelectToolComponent extends React.PureComponent<SelectToolProps> {

    handleParamChange = (data?: ButtonNumberEventData | SelectButtonsEventData) => {
        if (!data) return
        const {setSelectToolParams, paramsValue} = this.props;
        const {name, value} = data;
        if (name === 'mode' && isEnum(value, ESelectionMode)) {
            setSelectToolParams({...paramsValue, mode: value})
            return
        }
        if (name === 'curveType' && isEnum(value, ECurveType)) {
            setSelectToolParams({...paramsValue, curveType: value})
            return
        }
        if ((name === 'beta' || name === 'tension' || name === 'alpha') && typeof value === 'number') {
            setSelectToolParams({...paramsValue, [name]: value})
        }
    };
    handleBooleanParamChange = (data?: ButtonSelectEventData) => {
        if (!data || data.name !== 'autoReset') return
        const {setSelectToolParams, paramsValue} = this.props;
        setSelectToolParams({
            ...paramsValue,
            autoReset: !data.selected
        })
    };

    modeText = (item: any) => {
        const {text} = item;
        return this.props.t(`selectTypes.${text.toLowerCase()}`);
    };
    curveTypeText = (item: any) => {
        const {value} = item;
        return this.props.t(`select.curveType.${value}`);
    };

    render() {
        const {paramsValue, paramsConfigMap, t} = this.props;
        const {mode, curveType, aut, ...otherParams} = paramsConfigMap;
        return (
            <div className='select-tool'>

                <SelectButtons
                    hkLabel={'select.hotkeysDescription.mode'}
                    name="mode"
                    path="select.mode"
                    value={paramsValue.mode}
                    getText={this.modeText}
                    items={mode.props.items}
                    onChange={this.handleParamChange}/>

                <div className={'flex-row'}>
                    <ButtonHK
                        path={`select.autoReset`}
                        hkLabel={'select.hotkeysDescription.autoReset'}
                        name="autoReset"
                        selected={paramsValue.autoReset}
                        onClick={this.handleBooleanParamChange}
                    >
                        {t('select.autoReset')}
                    </ButtonHK>
                    <div className={'select-tool-params'}>
                        {paramsValue.mode === ESelectionMode.Points &&
                        <SelectDrop
                            hkLabel={'select.hotkeysDescription.curveType'}
                            name="curveType"
                            getText={this.curveTypeText}
                            value={paramsValue.curveType}
                            items={curveType.props.items}
                            onChange={this.handleParamChange}/>}

                        {Object.values(otherParams).map(({name, props}) => (
                            <ButtonNumberCF
                                withoutCF
                                value={name === 'beta' || name === 'tension' || name === 'alpha' ? paramsValue[name] : undefined}
                                name={name}
                                path={`selectTool.params.${name}`}
                                hkLabel={'select.hotkeysDescription.curveParam.' + name}
                                range={props.range}
                                pres={2}
                                valueD={50}
                                onChange={this.handleParamChange}/>
                        ))}

                    </div>
                </div>

            </div>
        );
    }
}


const paramsConfigMapSelector = createSelector(
    [(state: AppState) => state.selectTool.paramsConfig],
    (paramsConfig) => paramsConfig.reduce((res: {[key: string]: ParamConfig}, paramConfig) => {
        res[paramConfig.name] = paramConfig;
        return res;
    }, {}));

const mapStateToProps: MapStateToProps<SelectToolStateProps, SelectToolOwnProps, AppState> = state => ({
    paramsConfig: state.selectTool.paramsConfig,
    paramsValue: state.selectTool.params,
    paramsConfigMap: paramsConfigMapSelector(state),
});

const mapDispatchToProps: MapDispatchToProps<SelectToolActionProps, SelectToolOwnProps> = {
    setSelectToolParams
};

export const SelectTool = connect<SelectToolStateProps, SelectToolActionProps, SelectToolOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation("common")(SelectToolComponent));