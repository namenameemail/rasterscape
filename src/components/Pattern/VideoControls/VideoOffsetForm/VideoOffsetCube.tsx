import React, {useMemo} from 'react'
import {Vector, vectorMul, vectorsAdd} from '../../../../utils/vector'
import {Vector3D, vector3DMul} from '../../../../utils/vector3d'
import {CameraAxis} from '../../../../store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule/types'

const width = 210
const height = width + 4

const o: Vector = {x: width / 2, y: height - 2}

export const i: Vector = {x: 1, y: -0.5}
export const j: Vector = {x: 0, y: -1}
export const k: Vector = {x: -1, y: -0.5}

export const scale = (width - 4) / 2


const toSvgCoord = (v: Vector3D): Vector => {
    return vectorsAdd(o,
        vectorMul(i, scale * v.x),
        vectorMul(j, scale * v.y),
        vectorMul(k, scale * v.z))
}

const Line = (props: { v1: Vector3D, v2: Vector3D } & React.SVGProps<SVGLineElement>) => {
    const {v1, v2, ...rest} = props
    const V1: Vector = toSvgCoord(v1)
    const V2: Vector = toSvgCoord(v2)
    return (
        <line
            x1={V1.x}
            y1={V1.y}
            x2={V2.x}
            y2={V2.y}
            strokeWidth={1}
            stroke={'black'}
            pointerEvents={'none'}
            {...rest}
        />
    )
}

const Shape = (props: { vs: Vector3D[] } & React.SVGProps<SVGPathElement>) => {
    const {vs, ...rest} = props
    const d = useMemo(() => {
        return vs.reduce((res: string, v: Vector3D, index: number) => {
            const V: Vector = toSvgCoord(v)
            if (!index) {
                return res + `M ${V.x}, ${V.y} `
            } else {
                return res + `L ${V.x}, ${V.y} `
            }
        }, '') + 'Z'
    }, [vs])
    return (
        <path
            d={d}
            strokeWidth={1}
            stroke={'black'}
            pointerEvents={'none'}
            {...rest}
        />
    )
}

const g0 = {x: 0, y: 0, z: 0}
const g1 = {x: 0, y: 0, z: 1}
const g2 = {x: 0, y: 1, z: 0}
const g3 = {x: 0, y: 1, z: 1}
const g4 = {x: 1, y: 0, z: 0}
const g6 = {x: 1, y: 1, z: 0}
const g7 = {x: 1, y: 1, z: 1}

const THIN = 0.1
const ONE = 1
const TRANSP_GREY = 'rgba(0,0,0,0.07)'
const GREEN = 'green'//'rgb(256,255,0)'//'rgb(0,255, 0)'

const HANDLR_OFFSET = 0.02
const TEXT_SIZE = width / 10
export const xColorByCamAxis = {
    [CameraAxis.T]: 'red',
    [CameraAxis.X]: 'blue',
    [CameraAxis.Y]: 'red',
}
export const yColorByCamAxis = {
    [CameraAxis.T]: GREEN,
    [CameraAxis.X]: GREEN,
    [CameraAxis.Y]: 'blue',
}
export const tColorByCamAxis = {
    [CameraAxis.T]: 'blue',
    [CameraAxis.X]: 'red',
    [CameraAxis.Y]: GREEN,
}

type MouseDown = (e: React.MouseEvent) => void

export const VideoOffsetCube = (props: {
    cameraAxis: CameraAxis
    xChanging: boolean
    zChanging: boolean
    yrChanging: boolean
    handlerDownX0: MouseDown
    handlerDownX1: MouseDown
    handlerDownY0R: MouseDown
    handlerDownY1R: MouseDown
    handlerDownY0L: MouseDown
    handlerDownY1L: MouseDown
    handlerDownZ0: MouseDown
    handlerDownZ1: MouseDown
    c0m: Vector3D
    c1m: Vector3D
    c2m: Vector3D
    c3m: Vector3D
    c4m: Vector3D
    c6m: Vector3D
    c7m: Vector3D
    c0: Vector3D
    c1: Vector3D
    c2: Vector3D
    c3: Vector3D
    c4: Vector3D
    c5: Vector3D
    c6: Vector3D
    c7: Vector3D
    x0mY0Z0: Vector3D
    x0mY1Z1: Vector3D
    x1mY0Z0: Vector3D
    x1mY1Z1: Vector3D
    y0mX0Z0: Vector3D
    y0X0Z1: Vector3D
    y0mX0Z1: Vector3D
    y0X1Z0: Vector3D
    y0mX1Z0: Vector3D
    y0X1Z1: Vector3D
    y0mX1Z1: Vector3D
    y1X0Z1: Vector3D
    y1X1Z0: Vector3D
    y1X1Z1: Vector3D
    z0mX0Y0: Vector3D
    z0mX1Y1: Vector3D
    z1mX0Y0: Vector3D
    z1mX1Y1: Vector3D
    x0my1mz0m: Vector3D
    x1my1mz0m: Vector3D
    x0my0mZ0: Vector3D
    x1my0mZ0: Vector3D
    x0my0mZ1: Vector3D
    x1my0mZ1: Vector3D
    y0mz0mX1: Vector3D
    y0mz1mX1: Vector3D
    z0my1mx0m: Vector3D
    z1my1mx0m: Vector3D
    z0my0mX0: Vector3D
    z1my0mX0: Vector3D
    z0my0mX1: Vector3D
    z1my0mX1: Vector3D
    x0my1mZ1: Vector3D
    x1my1mZ1: Vector3D
    z0my1mX1: Vector3D
    z1my1mX1: Vector3D
}) => {
    return (
            <svg width={width} height={height} style={{
                background: 'radial-gradient(#f6f6f6, transparent)'
            }}>

                <text x={4} y={height - 6}
                      fontSize={TEXT_SIZE}
                      fill={tColorByCamAxis[props.cameraAxis]}
                      fontFamily={'Times new roman'} fontStyle={'italic'}
                >
                    t
                </text>
                <text x={width - 4} y={height - 6}
                      textAnchor="end"
                      fontSize={TEXT_SIZE}
                      fill={xColorByCamAxis[props.cameraAxis]}
                      fontFamily={'Times new roman'} fontStyle={'italic'}
                >
                    x
                </text>
                <text x={width - 4} y={4}
                      fill={yColorByCamAxis[props.cameraAxis]}
                      textAnchor="end"
                      alignmentBaseline={'hanging'}
                      fontSize={TEXT_SIZE} fontFamily={'Times new roman'} fontStyle={'italic'}
                >
                    y
                </text>
                <text x={4} y={4}
                      alignmentBaseline={'hanging'}
                      fill={'blue'}
                      fontSize={TEXT_SIZE} fontFamily={'Times new roman'} fontStyle={'italic'}>
                    {props.cameraAxis}
                </text>

                {/* GGGGGG */}
                {/*<Line v1={g5} v2={g1} strokeWidth={0.1}/>*/}
                {/*<Line v1={g5} v2={g4} strokeWidth={0.1}/>*/}
                <Line v1={props.y0mX1Z1} v2={g7} strokeWidth={0.1}/>

                {/*<Line v1={g2} v2={g3} strokeWidth={0.1}/>*/}
                {/*<Line v1={g2} v2={g6} strokeWidth={0.1}/>*/}

                <Line v1={g1} v2={g3} strokeWidth={0.1}/>

                <Line v1={g4} v2={g6} strokeWidth={0.1}/>

                <Line v1={g7} v2={g3} strokeWidth={0.1}/>
                <Line v1={g7} v2={g6} strokeWidth={0.1}/>

                {/*box*/}

                <Shape vs={[props.c1, props.c3, props.c7, props.c5]}
                       fill={TRANSP_GREY}//fill={props.cameraAxis === SlitMode.BACK ? SLIT_MODE : TRANSP_GREY}
                       strokeWidth={THIN}
                    //back
                />

                <Shape vs={[props.c4, props.c5, props.c7, props.c6]}
                       fill={TRANSP_GREY}//fill={props.cameraAxis === SlitMode.RIGHT ? SLIT_MODE : TRANSP_GREY}
                       strokeWidth={THIN}
                    //left
                />
                <Shape vs={[props.c0, props.c1, props.c5, props.c4]}
                       fill={TRANSP_GREY}//fill={props.cameraAxis === SlitMode.BOTTOM ? SLIT_MODE : TRANSP_GREY}
                       strokeWidth={THIN} //bottoom
                />

                <Shape vs={[props.c0, props.c1, props.c3, props.c2]}
                       fill={TRANSP_GREY}//fill={props.cameraAxis === SlitMode.LEFT ? SLIT_MODE : TRANSP_GREY}
                       strokeWidth={THIN} //right
                />
                <Shape vs={[props.c0, props.c4, props.c6, props.c2]}
                       fill={TRANSP_GREY}//fill={props.cameraAxis === SlitMode.FRONT ? SLIT_MODE : TRANSP_GREY}
                       strokeWidth={THIN} //front
                />
                <Shape vs={[props.c2, props.c3, props.c7, props.c6]}
                       fill={TRANSP_GREY}//fill={props.cameraAxis === SlitMode.TOP ? SLIT_MODE : TRANSP_GREY}
                       strokeWidth={THIN} //top
                />

                {/*front grid*/}
                <Line v1={props.x0mY0Z0} v2={props.x0my0mZ0} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.x1mY0Z0} v2={props.x1my0mZ0} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.y0mX0Z0} v2={props.y0mX1Z0} stroke={'black'} strokeWidth={THIN}/>
                {/*<Line v1={y1X0Z0} v2={props.y1X1Z0} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*left grid*/}
                <Line v1={props.z0mX0Y0} v2={props.z0my0mX0} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.z1mX0Y0} v2={props.z1my0mX0} stroke={'black'} strokeWidth={THIN}/>
                {/*<Line v1={y1mX0Z1} v2={y1mX0Z0} stroke={'black'} strokeWidth={THIN}/>*/}
                <Line v1={props.y0mX0Z1} v2={props.y0mX0Z0} stroke={'black'} strokeWidth={THIN}/>
                {/*/!*back square*!/*/}
                {/*<Line v1={x0y0Z1} v2={x0y1Z1}  stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x1y0Z1} v2={x1y1Z1}  stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x0y0Z1} v2={x1y0Z1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x0y1Z1} v2={x1y1Z1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*back grid*/}
                <Line v1={props.x0my0mZ1} v2={props.x0mY1Z1} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.x1my0mZ1} v2={props.x1mY1Z1} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.y0X0Z1} v2={props.y0X1Z1} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.y1X0Z1} v2={props.y1X1Z1} stroke={'black'} strokeWidth={THIN}/>
                {/*right square*/}
                {/*<Line v1={z0y0X1} v2={z0y1X1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={z1y0X1} v2={z1y1X1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={z1y1X1} v2={z0y1X1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={z1y0X1} v2={z0y0X1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*right grid*/}
                <Line v1={props.y0mz0mX1} v2={props.z0mX1Y1} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.y0mz1mX1} v2={props.z1mX1Y1} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.y0X1Z0} v2={props.y0X1Z1} stroke={'black'} strokeWidth={THIN}/>
                <Line v1={props.y1X1Z0} v2={props.y1X1Z1} stroke={'black'} strokeWidth={THIN}/>
                {/*bottom grid*/}
                {/*<Line v1={z0X0Y0} v2={z0X1Y0} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={z1X0Y0} v2={z1X1Y0} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x0Y0Z0} v2={x0Y0Z1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x1Y0Z0} v2={x1Y0Z1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*top squarre*/}
                {/*<Line v1={x0z0Y1} v2={x1z0Y1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x0z1Y1} v2={x1z1Y1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x0z0Y1} v2={x0z1Y1} stroke={'black'} strokeWidth={THIN}/>*/}
                {/*<Line v1={x1z0Y1} v2={x1z1Y1} stroke={'black'} strokeWidth={THIN}/>*/}


                {/*bottom grid*/}
                <Line v1={props.x0my0mZ0} v2={props.x0my0mZ1} stroke={'black'} strokeWidth={0.1}/>
                <Line v1={props.x1my0mZ0} v2={props.x1my0mZ1} stroke={'black'} strokeWidth={0.1}/>
                <Line v1={props.z0my0mX0} v2={props.z0my0mX1} stroke={'black'} strokeWidth={0.1}/>
                <Line v1={props.z1my0mX0} v2={props.z1my0mX1} stroke={'black'} strokeWidth={0.1}/>

                {/*top grid*/}
                <Line v1={props.x0my1mz0m} v2={props.x0my1mZ1} stroke={'black'} strokeWidth={0.1}/>
                <Line v1={props.x1my1mz0m} v2={props.x1my1mZ1} stroke={'black'} strokeWidth={0.1}/>
                <Line v1={props.z0my1mx0m} v2={props.z0my1mX1} stroke={'black'} strokeWidth={0.1}/>
                <Line v1={props.z1my1mx0m} v2={props.z1my1mX1} stroke={'black'} strokeWidth={0.1}/>


                {/*/!* frront dashes*!/*/}
                {/*<Line v1={x0y0Z0} v2={props.c0m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*<Line v1={x0y1Z0} v2={props.c2m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*<Line v1={x1y0Z0} v2={props.c4m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*<Line v1={x1y1Z0} v2={props.c6m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*/!* back dashes*!/*/}
                {/*<Line v1={x0y0Z1} v2={props.c1m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*<Line v1={x0y1Z1} v2={props.c3m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*<Line v1={x1y0Z1} v2={c5m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}
                {/*<Line v1={x1y1Z1} v2={props.c7m} stroke={'black'} strokeWidth={0.6} strokeDasharray={'2 2'}/>*/}


                {/*<Line v1={x0z0Y0} v2={x0z0Y1} stroke={'black'} strokeWidth={0.1}/>*/}
                {/*<Line v1={x0z1Y0} v2={x0z1Y1} stroke={'black'} strokeWidth={0.1}/>*/}
                {/*<Line v1={x1z0Y0} v2={x1z0Y1} stroke={'black'} strokeWidth={0.1}/>*/}
                {/*<Line v1={x1z1Y0} v2={x1z1Y1} stroke={'black'} strokeWidth={0.1}/>*/}


                {props.cameraAxis === CameraAxis.T && (<>
                    {/* x,y, z */}
                    <Line v1={props.c0} v2={props.c4} stroke={'red'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                    <Line v1={props.c0} v2={props.c2} stroke={GREEN} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                    <Line v1={props.c0} v2={props.c1} stroke={'blue'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                </>)}
                {props.cameraAxis === CameraAxis.X && (<>
                    {/* x,y, z */}
                    <Line v1={props.c0} v2={props.c1} stroke={'red'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                    <Line v1={props.c0} v2={props.c2} stroke={GREEN} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                    <Line v1={props.c0} v2={props.c4} stroke={'blue'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                </>)}
                {props.cameraAxis === CameraAxis.Y && (<>
                    {/* x,y, z */}
                    <Line v1={props.c0} v2={props.c4} stroke={'red'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                    <Line v1={props.c0} v2={props.c1} stroke={GREEN} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                    <Line v1={props.c0} v2={props.c2} stroke={'blue'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                </>)}


                {/* x,y, z */}
                <Line v1={g0} v2={vector3DMul(g4, 0.5)} stroke={'red'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                <Line v1={g0} v2={vector3DMul(g2, 0.5)} stroke={GREEN} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>
                <Line v1={g0} v2={vector3DMul(g1, 0.5)} stroke={'blue'} strokeWidth={ONE} pointerEvents={'none'} stroke-linecap="round"/>


                <Line v1={g0} v2={g4} stroke={'black'} strokeWidth={THIN} pointerEvents={'none'}/>
                {/*<Line v1={g0} v2={g2} stroke={'black'} strokeWidth={THIN} pointerEvents={'none'}/>*/}
                <Line v1={g0} v2={g1} stroke={'black'} strokeWidth={THIN} pointerEvents={'none'}/>
                {/* handlers */}


                <Shape vs={[props.c0m, props.c1m, props.c3m, props.c2m]}
                       fill={'transparent'}
                       cursor={props.xChanging ? 'grabbing' : 'grab'}
                       pointerEvents={'all'}
                       strokeWidth={0}
                       onMouseDown={props.c0.x < props.c4.x ? props.handlerDownX0 : props.handlerDownX1}
                />
                <Shape vs={[props.c0m, props.c4m, props.c6m, props.c2m]}
                       fill={'transparent'}
                       cursor={props.zChanging ? 'grabbing' : 'grab'}
                       pointerEvents={'all'}
                       strokeWidth={0}
                       onMouseDown={props.c0.z < props.c1.z ? props.handlerDownZ0 : props.handlerDownZ1}
                />
                <Shape vs={[props.c2m, props.c3m, props.c7m, props.c6m]}
                       fill={'transparent'}
                       cursor={props.yrChanging ? 'grabbing' : 'grab'}
                       pointerEvents={'all'}
                       strokeWidth={0}
                       onMouseDown={props.c0.y > props.c2.y ? props.handlerDownY0R : props.handlerDownY1R}
                />


                <Line v1={{...props.c4m, x: props.c4m.x + HANDLR_OFFSET}} v2={{...props.c6m, x: props.c6m.x + HANDLR_OFFSET}}
                      strokeWidth={10}
                      stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ew-resize'}
                      onMouseDown={props.c0.x < props.c4.x ? props.handlerDownX1 : props.handlerDownX0}/>
                <Line v1={{...props.c1m, z: props.c1m.z + HANDLR_OFFSET}} v2={{...props.c3m, z: props.c3m.z + HANDLR_OFFSET}}
                      strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ew-resize'}
                      onMouseDown={props.c0.z < props.c1.z ? props.handlerDownZ1 : props.handlerDownZ0}/>


                <Line v1={props.c0m} v2={props.c1m} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ns-resize'}
                      onMouseDown={props.c0.y < props.c2.y ? props.handlerDownY0L : props.handlerDownY1L}
                />
                <Line v1={props.c0m} v2={props.c4m} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ns-resize'}
                      onMouseDown={props.c0.y < props.c2.y ? props.handlerDownY0R : props.handlerDownY1R}
                />

                <Line v1={props.c2m} v2={props.c3m} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ns-resize'}
                      onMouseDown={props.c0.y > props.c2.y ? props.handlerDownY0L : props.handlerDownY1L}/>
                <Line v1={props.c2m} v2={props.c6m} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ns-resize'}
                      onMouseDown={props.c0.y > props.c2.y ? props.handlerDownY0R : props.handlerDownY1R}/>


                <Line v1={props.c7m} v2={props.c3m} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ew-resize'}
                      onMouseDown={props.c0.z > props.c1.z ? props.handlerDownZ0 : props.handlerDownZ1}/>
                <Line v1={props.c7m} v2={props.c6m} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}
                      cursor={'ew-resize'}
                      onMouseDown={props.c0.x > props.c4.x ? props.handlerDownX0 : props.handlerDownX1}/>

                {/* handlers 2*/}
                {/*<Line v1={props.y0X0Z1} v2={y0X0Z0} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}*/}
                {/*      cursor={'ns-resize'}*/}
                {/*      onMouseDown={props.handlerDownY0L}*/}
                {/*/>*/}
                {/*<Line v1={y0X0Z0} v2={props.y0X1Z0} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}*/}
                {/*      cursor={'ns-resize'}*/}
                {/*      onMouseDown={props.handlerDownY0R}*/}
                {/*/>*/}

                {/*<Line v1={props.y1X0Z1} v2={y1X0Z0} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}*/}
                {/*      cursor={'ns-resize'}*/}
                {/*      onMouseDown={props.handlerDownY1L}/>*/}
                {/*<Line v1={y1X0Z0} v2={props.y1X1Z0} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}*/}
                {/*      cursor={'ns-resize'}*/}
                {/*      onMouseDown={props.handlerDownY1R}/>*/}


                {/*<Line v1={{ ...x0Y0Z0, x: Math.max(x0Y0Z0.x, 0.1) }} v2={{ ...x0Y1Z0, x: Math.max(x0Y1Z0.x, 0.1) }}*/}
                {/*      strokeWidth={10}*/}
                {/*      stroke={'transparent'}*/}
                {/*      pointerEvents={'all'}*/}
                {/*      cursor={'ew-resize'} onMouseDown={props.handlerDownX0}/>*/}
                {/*<Line v1={x1Y0Z0} v2={x1Y1Z0} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}*/}
                {/*      cursor={'ew-resize'}*/}
                {/*      onMouseDown={props.handlerDownX1}/>*/}

                {/*<Line v1={{ ...z0X0Y0, z: Math.max(z0X0Y0.z, 0.1) }} v2={{ ...z0X0Y1, z: Math.max(z0X0Y1.z, 0.1) }}*/}
                {/*      strokeWidth={10}*/}
                {/*      stroke={'transparent'}*/}
                {/*      pointerEvents={'all'}*/}
                {/*      cursor={'ew-resize'} onMouseDown={props.handlerDownZ0}/>*/}
                {/*<Line v1={z1X0Y0} v2={z1X0Y1} strokeWidth={10} stroke={'transparent'} pointerEvents={'all'}*/}
                {/*      cursor={'ew-resize'} onMouseDown={props.handlerDownZ1}/>*/}
            </svg>
    )
}

