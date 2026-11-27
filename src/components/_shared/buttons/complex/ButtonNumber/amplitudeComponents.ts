import {LoopAmplitude} from "./LoopAmplitude";
import {ParaboloidAmplitude, Sis2Amplitude} from "./ParaboloidAmplitude";
import {SinAmplitude} from "./SinAmplitude";
import {WaveType} from "../../../../../store/changeFunctions/functions/wave";
import {FxyType} from "../../../../../store/changeFunctions/functions/fxy";
import {NoiseAmplitude} from "./NoiseAmplitude";
import {TimeDrawAmplitude} from "./TimeDrawAmplitude";
import {FxyArrayAmplitude} from "./FxyArrayAmplitude";

export const amplitudeComponent = {
    [WaveType.Sin]: SinAmplitude,
    [WaveType.Saw]: LoopAmplitude,
    [WaveType.Noise]: NoiseAmplitude,
    [WaveType.Draw]: TimeDrawAmplitude,
    [FxyType.Parab]: ParaboloidAmplitude,
    [FxyType.Sis2]: Sis2Amplitude,
    [FxyType.Array]: FxyArrayAmplitude,
};
