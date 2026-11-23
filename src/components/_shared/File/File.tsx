import * as React from "react";
import './inputFile.scss';
import {readImageFile} from "./helpers";

export interface FileProps {
    onChange(image: HTMLImageElement): void

    name: string
    children: string

    autofocus?: boolean
    autoblur?: boolean

    onMouseEnter?(e: React.MouseEvent<HTMLDivElement>): void
    onMouseMove?(e: React.MouseEvent<HTMLDivElement>): void
    onMouseLeave?(e: React.MouseEvent<HTMLDivElement>): void
}

export interface FileState {

}

export class File extends React.PureComponent<FileProps, FileState> {

    inputRef: React.RefObject<HTMLInputElement>;

    constructor(props: FileProps) {
        super(props);

        this.inputRef = React.createRef<HTMLInputElement>();
    }

    handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const image = await readImageFile(e.target.files?.[0]);

            this.props.onChange(image);
            const input = this.inputRef.current
            if (input) input.value = ''
        } catch (e) {

        }
    };


    handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {

        const { autofocus, onMouseEnter } = this.props;
        if (autofocus)
            this.inputRef.current?.focus();

        onMouseEnter?.(e);

    }

    handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { autofocus, onMouseMove } = this.props;
        if (autofocus && document.activeElement !== this.inputRef.current)
            this.inputRef.current?.focus();

        onMouseMove?.(e);

    }

    handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const { autoblur, onMouseLeave } = this.props;
        if (autoblur)
            this.inputRef.current?.blur();

        onMouseLeave?.(e);

    }

    render() {
        const {name, children} = this.props;
        return (
            <div
                className={'input-file'}
                onMouseEnter={this.handleMouseEnter}
                onMouseMove={this.handleMove}
                onMouseLeave={this.handleMouseLeave}
            >
                <input
                    type="file"
                    name={name}
                    id={name}
                    ref={this.inputRef}
                    onChange={this.handleFile}/>
                <label htmlFor={name}>{children}</label>
            </div>
        );
    }
}