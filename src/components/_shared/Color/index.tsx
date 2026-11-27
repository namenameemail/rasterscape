import * as React from "react";
import '../../../styles/color.scss';
import {ColorValue} from "./ColorValue";

export interface ColorProps {
    color: string
    onChange(color: string): void
}

export const Color = React.memo(({color}: ColorProps) => (
    <div className={'color'}>
        <ColorValue color={color}/>
    </div>
));
