import { useState } from "react";
import {
    button,
    Entity,
    Spin,
    useDevtoolsPanel,
    Views,
    type EntityProps,
} from "@spawnite/engine";

const startSpeed = 1;

/** What Feature is in the world, in one line. */
export function Feature({
    position = [0, 0, 0],
}: Pick<EntityProps, "position">) {
    const [speed, setSpeed] = useState(startSpeed);
    //  What the devtools show for it: at the top of the inspector, and over
    //  it in the world once it is pinned.
    useDevtoolsPanel({
        spinSpeed: { value: speed, onChange: setSpeed, min: 0, max: 10 },
        position,
        reset: button(() => setSpeed(startSpeed)),
    });

    return (
        <Entity
            name="Feature"
            position={position}
            ai={{ is: "a feature", actions: ["look at it"] }}
        >
            <Spin speed={speed} />
            <Views>
                <mesh>
                    <boxGeometry args={[0.5, 0.5, 0.5]} />
                    <meshStandardMaterial color="gold" />
                </mesh>
            </Views>
        </Entity>
    );
}
