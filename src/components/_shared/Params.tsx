import * as React from "react";
import {ButtonSelect} from "./buttons/simple/ButtonSelect";
import {ButtonNumber} from "./buttons/complex/ButtonNumber";
import {SelectButtons} from "./buttons/complex/SelectButtons";
import {EventData} from "../../utils/types";
import {File} from "./File/File";
import {EParamType, ParamConfig} from "./Params.types";

export const ParamComponents = {
    [EParamType.Boolean]: ButtonSelect,
    [EParamType.Select]: SelectButtons,
    [EParamType.Number]: ButtonNumber,
    [EParamType.ImageData]: File,
};

export interface ParamsProps {
    data: any
    value?: any
    name?: string

    onChange?(value?: any, name?: string): void
}

const ParamsComponent = ({data, value, name, onChange}: ParamsProps) => {
    const handleChange = (event: EventData) => {
        const key = event.name
        if (!key || !onChange) return
        onChange({...value, [key]: event.value}, name);
    };

    return (
        <div className={"params"}>
            {data.map((paramConfig: ParamConfig) => {
                const {type, name: paramName, props} = paramConfig;
                const Component = ParamComponents[type] || ButtonSelect;
                return (
                    <Component
                        {...props}
                        value={value[paramName]}
                        name={paramName}
                        onChange={handleChange}
                        key={paramName}/>
                );
            })}
        </div>
    );
};

export const Params = React.memo(ParamsComponent);
