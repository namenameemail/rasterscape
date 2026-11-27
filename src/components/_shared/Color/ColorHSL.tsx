import * as React from "react";

export interface ColorHSLProps {
    colorRGB: string
    onChangeRGB(colorRGB: string): void
}

export const ColorHSL = React.memo((_props: ColorHSLProps) => (
    <div>
    </div>
));
