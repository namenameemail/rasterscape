import React, {useCallback, useMemo, useState} from 'react'
import {useDrag} from 'bbuutoonnss'
import {createVector, Vector, vectorMul, vectorsAdd} from '../../../../utils/vector'
import {createVector3D} from '../../../../utils/vector3d'
import {
    CameraAxis,
    VideoOffset,
} from '../../../../store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule/types'
import {SelectDrop} from "../../../_shared/buttons/complex/SelectDrop";
import {HoverHideable} from "../../../_shared/HoverHideable/HoverHideable";
import './styles.scss';
import {ButtonNumberCF} from "../../../_shared/buttons/hotkeyed/ButtonNumberCF";
import {ButtonNumberEventData} from "../../../_shared/buttons/complex/ButtonNumber";
import {SelectButtonsEventData} from "../../../_shared/buttons/complex/SelectButtons";
import {VideoParams} from "../../../../store/patterns/video/types";
import cn from 'classnames'
import {
    VideoOffsetCube,
    i,
    j,
    k,
    scale,
    tColorByCamAxis,
    xColorByCamAxis,
    yColorByCamAxis,
} from './VideoOffsetCube'

export interface VideoOffsetFormProps {
    patternId: string
    value: VideoOffset
    params: VideoParams
    cameraAxis: CameraAxis
    onChange: (name: string, value: number) => void
    onCameraAxisChange: (value: CameraAxis) => void
}

const cameraAxisGetValue = (id?: string) => id

const percentRange = [0, 1] as [number, number]

export const VideoOffsetForm = (props: VideoOffsetFormProps) => {

    const {value, onChange, cameraAxis, onCameraAxisChange, patternId} = props
    const {x0, x1, y0, y1, z0, z1} = value
    const x0m = Math.min(value.x0, value.x1)
    const x1m = Math.max(value.x0, value.x1)

    const y0m = Math.min(value.y0, value.y1)
    const y1m = Math.max(value.y0, value.y1)

    const z0m = Math.min(value.z0, value.z1)
    const z1m = Math.max(value.z0, value.z1)


    // const x0m = value.x0
    // const x1m = value.x1
    //
    // const y0m = value.y0
    // const y1m = value.y1
    //
    // const z0m = value.z0
    // const z1m = value.z1

    const c0m = useMemo(() => createVector3D(x0m, y0m, z0m), [value])
    const c1m = useMemo(() => createVector3D(x0m, y0m, z1m), [value])
    const c2m = useMemo(() => createVector3D(x0m, y1m, z0m), [value])
    const c3m = useMemo(() => createVector3D(x0m, y1m, z1m), [value])
    const c4m = useMemo(() => createVector3D(x1m, y0m, z0m), [value])
    const c6m = useMemo(() => createVector3D(x1m, y1m, z0m), [value])
    const c7m = useMemo(() => createVector3D(x1m, y1m, z1m), [value])

    const c0 = useMemo(() => createVector3D(x0, y0, z0), [value])
    const c1 = useMemo(() => createVector3D(x0, y0, z1), [value])
    const c2 = useMemo(() => createVector3D(x0, y1, z0), [value])
    const c3 = useMemo(() => createVector3D(x0, y1, z1), [value])
    const c4 = useMemo(() => createVector3D(x1, y0, z0), [value])
    const c5 = useMemo(() => createVector3D(x1, y0, z1), [value])
    const c6 = useMemo(() => createVector3D(x1, y1, z0), [value])
    const c7 = useMemo(() => createVector3D(x1, y1, z1), [value])

    const x0mY0Z0 = useMemo(() => createVector3D(x0m, 0, 0), [value])
    const x0mY1Z1 = useMemo(() => createVector3D(x0m, 1, 1), [value])
    const x1mY0Z0 = useMemo(() => createVector3D(x1m, 0, 0), [value])
    const x1mY1Z1 = useMemo(() => createVector3D(x1m, 1, 1), [value])

    const y0mX0Z0 = useMemo(() => createVector3D(0, y0m, 0), [value])
    const y0X0Z1 = useMemo(() => createVector3D(0, y0, 1), [value])
    const y0mX0Z1 = useMemo(() => createVector3D(0, y0m, 1), [value])
    const y0X1Z0 = useMemo(() => createVector3D(1, y0, 0), [value])
    const y0mX1Z0 = useMemo(() => createVector3D(1, y0m, 0), [value])
    const y0X1Z1 = useMemo(() => createVector3D(1, y0, 1), [value])
    const y0mX1Z1 = useMemo(() => createVector3D(1, y0m, 1), [value])
    const y1X0Z1 = useMemo(() => createVector3D(0, y1, 1), [value])
    const y1X1Z0 = useMemo(() => createVector3D(1, y1, 0), [value])
    const y1X1Z1 = useMemo(() => createVector3D(1, y1, 1), [value])

    const z0mX0Y0 = useMemo(() => createVector3D(0, 0, z0m), [value])
    const z0mX1Y1 = useMemo(() => createVector3D(1, 1, z0m), [value])
    const z1mX0Y0 = useMemo(() => createVector3D(0, 0, z1m), [value])
    const z1mX1Y1 = useMemo(() => createVector3D(1, 1, z1m), [value])


    const x0my1mz0m = useMemo(() => createVector3D(x0m, y1m, z0m), [value])
    const x1my1mz0m = useMemo(() => createVector3D(x1m, y1m, z0m), [value])

    const x0my0mZ0 = useMemo(() => createVector3D(x0m, y0m, 0), [value])
    const x1my0mZ0 = useMemo(() => createVector3D(x1m, y0m, 0), [value])

    const x0my0mZ1 = useMemo(() => createVector3D(x0m, y0m, 1), [value])
    const x1my0mZ1 = useMemo(() => createVector3D(x1m, y0m, 1), [value])
    const y0mz0mX1 = useMemo(() => createVector3D(1, y0m, z0m), [value])
    const y0mz1mX1 = useMemo(() => createVector3D(1, y0m, z1m), [value])

    const z0my1mx0m = useMemo(() => createVector3D(x0m, y1m, z0m), [value])
    const z1my1mx0m = useMemo(() => createVector3D(x0m, y1m, z1m), [value])

    const z0my0mX0 = useMemo(() => createVector3D(0, y0m, z0m), [value])
    const z1my0mX0 = useMemo(() => createVector3D(0, y0m, z1m), [value])

    const z0my0mX1 = useMemo(() => createVector3D(1, y0m, z0m), [value])
    const z1my0mX1 = useMemo(() => createVector3D(1, y0m, z1m), [value])


    const x0my1mZ1 = useMemo(() => createVector3D(x0m, y1m, 1), [value])
    const x1my1mZ1 = useMemo(() => createVector3D(x1m, y1m, 1), [value])

    const z0my1mX1 = useMemo(() => createVector3D(1, y1m, z0m), [value])
    const z1my1mX1 = useMemo(() => createVector3D(1, y1m, z1m), [value])




    const [current, setCurrent] = useState<keyof VideoOffset | null>(null)

    const handlerChangeYR = useCallback((vec: Vector) => {
        if (current == null) return
        const val = vectorsAdd(createVector(0, 0), vectorMul(j, -1 * vec.y), vectorMul(i, -1 * vec.x))
        onChange(current, Math.max(0, Math.min(1, val.y)))
    }, [current, onChange])


    const handlerChangeYL = useCallback((vec: Vector) => {
        if (current == null) return
        const val = vectorsAdd(createVector(0, 0), vectorMul(j, -1 * vec.y), vectorMul(k, vec.x))
        onChange(current, Math.max(0, Math.min(1, val.y)))
    }, [current, onChange])


    const handlerChangeX = useCallback((vec: Vector) => {
        if (current == null) return
        const val = vectorsAdd(createVector(0, 0), vectorMul(i, vec.x))
        onChange(current, Math.max(0, Math.min(1, val.x)))
    }, [current, onChange])

    const handlerChangeZ = useCallback((vec: Vector) => {
        if (current == null) return
        const val = vectorsAdd(createVector(0, 0), vectorMul(k, -vec.x))
        onChange(current, Math.max(0, Math.min(1, val.x)))
    }, [current, onChange])

    const [yrChanging, startChangeYR] = useDrag(handlerChangeYR, -scale)
    const [, startChangeYL] = useDrag(handlerChangeYL, -scale)
    const [xChanging, startChangeX] = useDrag(handlerChangeX, scale)
    const [zChanging, startChangeZ] = useDrag(handlerChangeZ, -scale)

    const handlerDownYR = useCallback((name: keyof VideoOffset) => (e: React.MouseEvent) => {
        setCurrent(name)
        startChangeYR(e.nativeEvent, createVector(0, value[name]))
    }, [value, startChangeYR])

    const handlerDownYL = useCallback((name: keyof VideoOffset) => (e: React.MouseEvent) => {
        setCurrent(name)
        startChangeYL(e.nativeEvent, createVector(0, value[name]))
    }, [value, startChangeYL])

    const handlerDownX = useCallback((name: keyof VideoOffset) => (e: React.MouseEvent) => {
        setCurrent(name)
        startChangeX(e.nativeEvent, createVector(value[name], 0))
    }, [value, startChangeX])

    const handlerDownZ = useCallback((name: keyof VideoOffset) => (e: React.MouseEvent) => {
        setCurrent(name)
        startChangeZ(e.nativeEvent, createVector(value[name], 0))
    }, [value, startChangeZ])

    const handlerDownX0 = useMemo(() => handlerDownX('x0'), [handlerDownX])
    const handlerDownX1 = useMemo(() => handlerDownX('x1'), [handlerDownX])
    const handlerDownY0R = useMemo(() => handlerDownYR('y0'), [handlerDownYR])
    const handlerDownY1R = useMemo(() => handlerDownYR('y1'), [handlerDownYR])
    const handlerDownY0L = useMemo(() => handlerDownYL('y0'), [handlerDownYL])
    const handlerDownY1L = useMemo(() => handlerDownYL('y1'), [handlerDownYL])
    const handlerDownZ0 = useMemo(() => handlerDownZ('z0'), [handlerDownZ])
    const handlerDownZ1 = useMemo(() => handlerDownZ('z1'), [handlerDownZ])

    const handleChangeCameraAxis = useCallback((data?: SelectButtonsEventData) => {
        if (data?.value == null) return
        onCameraAxisChange(data.value)
    }, [onCameraAxisChange])

    const handleChangeOffset = useCallback((data?: ButtonNumberEventData) => {
        if (data?.name == null || typeof data.value !== 'number') return
        onChange(data.name, data.value)
    }, [onChange])

    return (
        <div className={'video-offset'}>
            <VideoOffsetCube
                cameraAxis={cameraAxis}
                xChanging={xChanging}
                zChanging={zChanging}
                yrChanging={yrChanging}
                handlerDownX0={handlerDownX0}
                handlerDownX1={handlerDownX1}
                handlerDownY0R={handlerDownY0R}
                handlerDownY1R={handlerDownY1R}
                handlerDownY0L={handlerDownY0L}
                handlerDownY1L={handlerDownY1L}
                handlerDownZ0={handlerDownZ0}
                handlerDownZ1={handlerDownZ1}
                c0m={c0m}
                c1m={c1m}
                c2m={c2m}
                c3m={c3m}
                c4m={c4m}
                c6m={c6m}
                c7m={c7m}
                c0={c0}
                c1={c1}
                c2={c2}
                c3={c3}
                c4={c4}
                c5={c5}
                c6={c6}
                c7={c7}
                x0mY0Z0={x0mY0Z0}
                x0mY1Z1={x0mY1Z1}
                x1mY0Z0={x1mY0Z0}
                x1mY1Z1={x1mY1Z1}
                y0mX0Z0={y0mX0Z0}
                y0X0Z1={y0X0Z1}
                y0mX0Z1={y0mX0Z1}
                y0X1Z0={y0X1Z0}
                y0mX1Z0={y0mX1Z0}
                y0X1Z1={y0X1Z1}
                y0mX1Z1={y0mX1Z1}
                y1X0Z1={y1X0Z1}
                y1X1Z0={y1X1Z0}
                y1X1Z1={y1X1Z1}
                z0mX0Y0={z0mX0Y0}
                z0mX1Y1={z0mX1Y1}
                z1mX0Y0={z1mX0Y0}
                z1mX1Y1={z1mX1Y1}
                x0my1mz0m={x0my1mz0m}
                x1my1mz0m={x1my1mz0m}
                x0my0mZ0={x0my0mZ0}
                x1my0mZ0={x1my0mZ0}
                x0my0mZ1={x0my0mZ1}
                x1my0mZ1={x1my0mZ1}
                y0mz0mX1={y0mz0mX1}
                y0mz1mX1={y0mz1mX1}
                z0my1mx0m={z0my1mx0m}
                z1my1mx0m={z1my1mx0m}
                z0my0mX0={z0my0mX0}
                z1my0mX0={z1my0mX0}
                z0my0mX1={z0my0mX1}
                z1my0mX1={z1my0mX1}
                x0my1mZ1={x0my1mZ1}
                x1my1mZ1={x1my1mZ1}
                z0my1mX1={z0my1mX1}
                z1my1mX1={z1my1mX1}
            />

            <HoverHideable
                className={'video-offset_axis-handler'}
                button={''}>
                <SelectDrop
                    path={`pattern.${patternId}.video.cameraAxis`}
                    className={'camera-axis'}
                    hkLabel={'pattern.hotkeysDescription.video.cameraAxis'}
                    hkData1={patternId}
                    getValue={cameraAxisGetValue}
                    getText={cameraAxisGetValue}
                    items={Object.values(CameraAxis)}
                    value={cameraAxis}
                    name={'cameraAxis'}
                    onChange={handleChangeCameraAxis}
                />
            </HoverHideable>
            <HoverHideable
                className={cn('video-offset_x-handler', 'video-offset-' + xColorByCamAxis[cameraAxis])}
                button={''}>
                <ButtonNumberCF
                    hkLabel={'pattern.hotkeysDescription.video.offset.x0'} // !!
                    hkData1={patternId}
                    // withoutCF
                    pres={2}
                    // className={cn('x0', {
                    //     [params.edgeMode]: true,
                    //     [stackTypeClassNames[params.stackType]]: true,
                    // })}
                    path={`patterns.${patternId}.video.params.offset.x0`}
                    name={'x0'}
                    // getText={this.stackSizeText}
                    value={value.x0}
                    range={percentRange}
                    onChange={handleChangeOffset}
                />
                <ButtonNumberCF
                    hkLabel={'pattern.hotkeysDescription.video.offset.x1'} // !!
                    hkData1={patternId}
                    // withoutCF
                    pres={2}
                    // className={cn('x1', {
                    //     [params.edgeMode]: true,
                    //     [stackTypeClassNames[params.stackType]]: true,
                    // })}
                    path={`patterns.${patternId}.video.params.offset.x1`}
                    name={'x1'}
                    // getText={this.stackSizeText}
                    value={value.x1}
                    range={percentRange}
                    onChange={handleChangeOffset}
                />
            </HoverHideable>
            <HoverHideable
                className={cn('video-offset_y-handler', 'video-offset-' + yColorByCamAxis[cameraAxis])}
                button={''}>
                <ButtonNumberCF
                    hkLabel={'pattern.hotkeysDescription.video.offset.y0'} // !!
                    hkData1={patternId}
                    // withoutCF
                    pres={2}
                    // className={cn('y0', {
                    //     [params.edgeMode]: true,
                    //     [stackTypeClassNames[params.stackType]]: true,
                    // })}
                    path={`patterns.${patternId}.video.params.offset.y0`}
                    name={'y0'}
                    // getText={this.stackSizeText}
                    value={value.y0}
                    range={percentRange}
                    onChange={handleChangeOffset}
                />
                <ButtonNumberCF
                    hkLabel={'pattern.hotkeysDescription.video.offset.y1'} // !!
                    hkData1={patternId}
                    // withoutCF
                    pres={2}
                    // className={cn('y1', {
                    //     [params.edgeMode]: true,
                    //     [stackTypeClassNames[params.stackType]]: true,
                    // })}
                    path={`patterns.${patternId}.video.params.offset.y1`}
                    name={'y1'}
                    // getText={this.stackSizeText}
                    value={value.y1}
                    range={percentRange}
                    onChange={handleChangeOffset}
                />

            </HoverHideable>
            <HoverHideable
                className={cn('video-offset_z-handler', 'video-offset-' + tColorByCamAxis[cameraAxis])}
                button={''}>
                <ButtonNumberCF
                    hkLabel={'pattern.hotkeysDescription.video.offset.z0'} // !!
                    hkData1={patternId}
                    // withoutCF
                    pres={2}
                    // className={cn('z0', {
                    //     [params.edgeMode]: true,
                    //     [stackTypeClassNames[params.stackType]]: true,
                    // })}
                    path={`patterns.${patternId}.video.params.offset.z0`}
                    name={'z0'}
                    // getText={this.stackSizeText}
                    value={value.z0}
                    range={percentRange}
                    onChange={handleChangeOffset}
                />

                <ButtonNumberCF
                    hkLabel={'pattern.hotkeysDescription.video.offset.z1'} // !!
                    hkData1={patternId}
                    // withoutCF
                    pres={2}
                    // className={cn('z1', {
                    //     [params.edgeMode]: true,
                    //     [stackTypeClassNames[params.stackType]]: true,
                    // })}
                    path={`patterns.${patternId}.video.params.offset.z1`}
                    name={'z1'}
                    // getText={this.stackSizeText}
                    value={value.z1}
                    range={percentRange}
                    onChange={handleChangeOffset}
                />

            </HoverHideable>

        </div>
    )
}
