import {ECompositeOperation} from '../store/compositeOperations'
import {blendTextureOver} from './blend'
import {blitTexture, copyTexture2D} from './draw'
import type {GlContext} from './GlContext'
import {polygonVertices} from './polygonShape'
import {stampCanvasMat, type StampDrawParams} from './stampMat'

export const stampPolygons = (
    ctx: GlContext,
    dest: WebGLTexture,
    destW: number,
    destH: number,
    destFlipY: boolean,
    stamps: StampDrawParams[],
    sides: number,
    kink: number,
    radius: number,
    opacity: number,
    clipMask?: HTMLCanvasElement | null,
    mode: ECompositeOperation = ECompositeOperation.SourceOver,
): void => {
    if (!stamps.length) return

    const {gl} = ctx
    if (destFlipY) {
        const scratch = ctx.ensureScratch(destW, destH)
        blitTexture(ctx, dest, scratch, destW, destH, true)
        copyTexture2D(ctx, scratch, dest, destW, destH)
    }

    const layer = ctx.ensureLayer(destW, destH)
    ctx.bindTexture2DTarget(layer, destW, destH)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.useProgram(ctx.polygonProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, clipMask ? ctx.uploadClipMask(clipMask) : ctx.ensureWhiteTex())
    gl.uniform1i(gl.getUniformLocation(ctx.polygonProgram, 'u_mask'), 0)
    gl.uniform1f(gl.getUniformLocation(ctx.polygonProgram, 'u_useMask'), clipMask ? 1 : 0)
    gl.uniform1f(gl.getUniformLocation(ctx.polygonProgram, 'u_maskFlipY'), clipMask ? 1 : 0)
    gl.uniform2f(gl.getUniformLocation(ctx.polygonProgram, 'u_destSize'), destW, destH)
    gl.uniform2fv(gl.getUniformLocation(ctx.polygonProgram, 'u_verts[0]'), polygonVertices(radius, sides, kink))
    gl.uniform1i(gl.getUniformLocation(ctx.polygonProgram, 'u_count'), sides * 2)

    gl.bindBuffer(gl.ARRAY_BUFFER, ctx.stampBuffer)
    const aCorner = gl.getAttribLocation(ctx.polygonProgram, 'a_corner')
    gl.vertexAttribPointer(aCorner, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(aCorner)

    const uMat = gl.getUniformLocation(ctx.polygonProgram, 'u_mat')
    const uStampSize = gl.getUniformLocation(ctx.polygonProgram, 'u_stampSize')
    const uColor = gl.getUniformLocation(ctx.polygonProgram, 'u_color')

    for (const stamp of stamps) {
        const color = stamp.color ?? [1, 1, 1]
        gl.uniform2f(uStampSize, stamp.width, stamp.height)
        gl.uniform3f(uColor, color[0], color[1], color[2])
        gl.uniformMatrix3fv(uMat, false, stampCanvasMat(stamp))
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    gl.disable(gl.BLEND)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, null)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)

    blendTextureOver(ctx, dest, layer, destW, destH, false, false, mode, opacity, true)
}
