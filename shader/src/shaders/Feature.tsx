import { Shader, type ShaderContext } from "@spawnite/engine";
import { mx_noise_float, vec3 } from "three/tsl";

/** The colour of each point, as a graph of `three/tsl` nodes: noise across
 *  the mesh's UVs that changes over the world's time. Edit the nodes; each
 *  key of `uniforms` is a value the component passes in. Named for the
 *  `<Shader>` prop it fills. */
const fragment = ({
    uv,
    time,
    uniforms,
}: ShaderContext<{ speed: number; scale: number }>) => {
    //  Three's MaterialX noise, about -1 to 1, mapped to 0 to 1.
    const noise = mx_noise_float(
        vec3(uv.mul(uniforms.scale), time.mul(uniforms.speed)),
    )
        .mul(0.5)
        .add(0.5);
    return vec3(noise);
};

export interface FeatureMaterialProps {
    /** How fast the pattern changes, per second of world time. */
    speed?: number;
    /** How many cells of the pattern cross the mesh. */
    scale?: number;
}

/** The material of the mesh it sits in: what Feature draws, on the world's
 *  clock, so a paused game holds it. */
export function FeatureMaterial({
    speed = 0.5,
    scale = 4,
}: FeatureMaterialProps) {
    return <Shader fragment={fragment} uniforms={{ speed, scale }} />;
}
