import type { RigParams } from './max-rig.types';
import {
  FRAGMENT_SHADER,
  LANDMARKS,
  POSE_INDEX,
  RIG_BOX,
  VERTEX_SHADER,
} from './max-shader.constants';

export type RigImages = { poses: HTMLImageElement; views: HTMLImageElement };

export type DrawRig = (params: RigParams) => void;

const SINGLES = [
  'real',
  'turn',
  'blur',
  'mix',
  'lift',
  'shift',
  'bend',
  'mouth',
  'mouthW',
  'mouthSrc',
  'puff',
] as const;
const PAIRS = ['sq', 'ear', 'look', 'lid', 'lidLow', 'gulp'] as const;

const uniformName = (key: string) => `u${key.charAt(0).toUpperCase()}${key.slice(1)}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Max rig: cannot create a shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(`Max rig: ${gl.getShaderInfoLog(shader) ?? 'shader failed'}`);
  }
  return shader;
}

function link(gl: WebGL2RenderingContext): WebGLProgram {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Max rig: ${gl.getProgramInfoLog(program) ?? 'link failed'}`);
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  return program;
}

function upload(gl: WebGL2RenderingContext, unit: number, image: HTMLImageElement): void {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

function setFixed(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  scale: number,
  tile: number,
): void {
  const u = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1f(u('uLod'), Math.max(0, Math.log2(tile / RIG_BOX.art / scale)));
  gl.uniform1f(u('uTexel'), tile / RIG_BOX.art);
  gl.uniform1i(u('uAtlas'), 0);
  gl.uniform1i(u('uViews'), 1);
  gl.uniform1f(u('uScale'), scale);
  gl.uniform2f(u('uSize'), RIG_BOX.width * scale, RIG_BOX.height * scale);
  gl.uniform2f(u('uOff'), RIG_BOX.left, RIG_BOX.top);
  gl.uniform4fv(u('uEyes'), LANDMARKS.eyes);
  gl.uniform4fv(u('uEars'), LANDMARKS.ears);
  gl.uniform1fv(u('uEarLen'), LANDMARKS.earLengths);
  gl.uniform2fv(u('uMouthC'), LANDMARKS.mouths);
}

export function createRig(canvas: HTMLCanvasElement, images: RigImages, scale: number): DrawRig {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) throw new Error('Max rig needs WebGL2');
  const program = link(gl);
  upload(gl, 0, images.poses);
  upload(gl, 1, images.views);
  setFixed(gl, program, scale, images.poses.naturalHeight);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const singles = SINGLES.map((key) => [key, u(uniformName(key))] as const);
  const pairs = PAIRS.map((key) => [key, u(uniformName(key))] as const);
  const poseA = u('uA');
  const poseB = u('uB');
  return (params) => {
    for (const [key, at] of singles) gl.uniform1f(at, params[key]);
    for (const [key, at] of pairs) gl.uniform2f(at, params[key][0], params[key][1]);
    gl.uniform1f(poseA, POSE_INDEX[params.a]);
    gl.uniform1f(poseB, POSE_INDEX[params.b]);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.finish();
  };
}
