export const createShader = (gl: WebGL2RenderingContext, source: string, type: GLenum): WebGLShader | null => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
}

export const createProgram = (gl: WebGL2RenderingContext, vertexShaderSource: string, fragmentShaderSource: string): WebGLProgram | null => {
    const program = gl.createProgram()
    if (!program) return null
    const vshader = createShader(gl, vertexShaderSource, gl.VERTEX_SHADER)
    const fshader = createShader(gl, fragmentShaderSource, gl.FRAGMENT_SHADER)
    if (!vshader || !fshader) return null
    gl.attachShader(program, vshader)
    gl.deleteShader(vshader)
    gl.attachShader(program, fshader)
    gl.deleteShader(fshader)
    gl.linkProgram(program)

    let log = gl.getProgramInfoLog(program)
    if (log) {
        console.log(log)
    }

    log = gl.getShaderInfoLog(vshader)
    if (log) {
        console.log(log)
    }

    log = gl.getShaderInfoLog(fshader)
    if (log) {
        console.log(log)
    }

    return program
}
