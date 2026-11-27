import * as React from "react";

export interface ColorRGBProps {
    colorRGB: string
    onChangeRGB(colorRGB: string): void
}

export const ColorRGB = React.memo((_props: ColorRGBProps) => (
    <div></div>
));
