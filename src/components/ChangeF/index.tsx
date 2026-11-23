import * as React from "react";
import classNames from "classnames";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../store";
import {addCF} from "../../store/changeFunctions/actions";
import {ECFType} from "../../store/changeFunctions/types";
import {setChangingMode} from "../../store/changing/actions";
import {ChangingMode} from "../../store/changing/types";
import {enumToSelectItems} from "../../utils/utils";
import {SelectButtons, SelectButtonsEventData} from "../_shared/buttons/complex/SelectButtons";
import {WithTranslation, withTranslation} from "react-i18next";
import {ChangeFItem} from "./ChangeFItem";
import './styles.scss';

export interface ChangeFStateProps {
    cfs: string[]
    changingMode: ChangingMode
    tutorial: boolean
    highlighted: string | null
    typeHighlighted: ECFType[]
}

export interface ChangeFActionProps {
    addCF(cfType: ECFType): void

    setChangingMode(mode: ChangingMode): void
}

export interface ChangeFOwnProps {

}

export interface ChangeFProps extends ChangeFStateProps, ChangeFActionProps, ChangeFOwnProps, WithTranslation {

}

export interface ChangeFState {

}

const modesItems = enumToSelectItems(ChangingMode);

const isEcfType = (value: unknown): value is ECFType =>
    value === ECFType.WAVE || value === ECFType.FXY || value === ECFType.DEPTH

const isChangingMode = (value: unknown): value is ChangingMode =>
    value === ChangingMode.Auto || value === ChangingMode.On || value === ChangingMode.Off

const getTypeClassName = (typeHighlighted: ECFType[]) => (type?: unknown) => classNames({['highlighted']: isEcfType(type) && typeHighlighted.includes(type)});
const typesItems = Object.values(ECFType);

const ChangeFComponent: React.FC<ChangeFProps> = (props) => {

    const {
        cfs,
        changingMode,
        highlighted,
        typeHighlighted,
        addCF,
        setChangingMode,
        t,
    } = props;

    const handleAddCF = React.useCallback((data?: SelectButtonsEventData) => {
        if (!isEcfType(data?.value)) return
        addCF(data.value);
    }, [addCF]);

    const handleModeChange = React.useCallback((data?: SelectButtonsEventData) => {
        if (!isChangingMode(data?.value)) return
        setChangingMode(data.value);
    }, [setChangingMode]);

    const getTypeValue = React.useMemo(() => (type?: unknown) => type, []);
    const getTypeText = React.useMemo(() => (type?: unknown) => typeof type === 'string' ? t('cf.type.' + type) : '', [t]);
    const getModeText = React.useMemo(() => (item?: {value?: unknown}) => typeof item?.value === 'string' ? t('cf.mode.' + item.value) : '', [t]);

    return (
        <div className="change-functions">
            <div className="control-buttons">
                <SelectButtons
                    itemClassName={getTypeClassName(typeHighlighted)}
                    items={typesItems}
                    getText={getTypeText}
                    getValue={getTypeValue}
                    hkLabel={'cf.type'}
                    onItemClick={handleAddCF}
                />
                {!!cfs.length && (
                    <SelectButtons
                        className={classNames('modes', changingMode)}
                        items={modesItems}
                        value={changingMode}
                        hkLabel={'cf.mode'}
                        getText={getModeText}
                        onChange={handleModeChange}
                        maxKeysCount={1}
                    />
                )}
            </div>
            <div className="functions-list">
                {cfs.slice().reverse().map(cf => {
                    return <ChangeFItem
                        key={cf}
                        id={cf}
                        highlighted={highlighted === cf}
                    />
                })}
            </div>
        </div>
    );

};

// const cfsSelector

const mapStateToProps: MapStateToProps<ChangeFStateProps, {}, AppState> = (state) => ({
    cfs: state.changeFunctions.namesList,
    changingMode: state.changing.mode,
    tutorial: state.tutorial.on,
    highlighted: state.changeFunctionHighlights.highlighted,
    typeHighlighted: state.changeFunctionHighlights.typeHighlighted,
});

const mapDispatchToProps: MapDispatchToProps<ChangeFActionProps, ChangeFOwnProps> = {
    addCF, setChangingMode
};

export const ChangeF = connect<ChangeFStateProps, ChangeFActionProps, ChangeFOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation("common")(ChangeFComponent));