declare module 'bbuutoonnss' {
    import {FC} from 'react'

    type Vec = {x: number, y: number}

    export function useDrag(
        onChange: (vec: Vec, e: MouseEvent) => void,
        scale?: number,
        onUp?: (e: MouseEvent) => void,
    ): [boolean, (e: MouseEvent, startValue: Vec) => void]

    export const SelectVideoDevice: FC<{
        className?: string
        value?: string
        onSelect?: (value: any) => void
    }>
    export const Button: FC<any>
    export const ButtonSelect: FC<any>
    export class CameraService {
        stream: any
        init(params: any): any
        start(): any
        stop(): any
        setDevice(device: any): any
        receiveImage(): any
    }
    export type CameraServiceInitParams = any
}
