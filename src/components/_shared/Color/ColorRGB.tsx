import * as React from "react";

export interface ColorRGBProps {
    colorRGB: string
    onChangeRGB(colorRGB: string): void
}

export interface ColorRGBState {

}

export class ColorRGB extends React.PureComponent<ColorRGBProps, ColorRGBState> {

    render() {
        return (
            <div></div>
        );
    }
}