import * as React from "react";

export interface ColorValueProps {
    color: string
}

export const ColorValue = React.memo(({color}: ColorValueProps) => (
    <div className={'color-value'} style={{backgroundColor: color}}></div>
));
