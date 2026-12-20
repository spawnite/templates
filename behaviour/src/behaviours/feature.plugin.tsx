import { useBehaviour } from "@spawnite/engine";
import {
    createQuery,
    defineBehaviour,
    definePlugin,
    defineSystem,
    defineTrait,
    Phase,
    RunContext,
    updateEach,
} from "@spawnite/engine/core";

/** The plugin's name, which the composer and the step's profile show:
 *  lower case words joined by dashes. */
const pluginName = "feature";

/** What Feature does to its entity, in one line. */
export const FeatureTrait = defineTrait("feature", { speed: 1 });

export const FeatureBehaviour = defineBehaviour({
    //  The name its trait dumps under, Add behaviour offers it by and the
    //  Wiki lists it by, which its page at wiki/behaviour/feature.md takes.
    name: "feature",
    trait: FeatureTrait,
    //  Its component throws, naming the line to add, in a game whose
    //  src/game.ts does not list the plugin below.
    plugin: pluginName,
    //  The step decides what it does: the room in a game with one.
    runsOn: RunContext.Server,
    source: "src/behaviours/feature.plugin.tsx",
    description: "What Feature does to its entity, in one line.",
    ai: ({ speed }) => ({
        is: "a feature",
        facts: [speed > 0 ? "moving" : "still"],
        actions: ["look at it"],
    }),
    ranges: { speed: { min: 0, max: 10, step: 0.1 } },
});

const features = createQuery(FeatureTrait);

/** Feature's plugin, which src/game.ts lists: its system runs every step
 *  over each entity with the trait. The system's entry declares no
 *  `runsOn`, so in a game with a room the room alone runs it and streams
 *  what it changed. */
export const feature = definePlugin(() => ({
    name: pluginName,
    description: "What Feature does to its entities, in one line.",
    systems: [
        defineSystem({
            name: "step",
            phase: Phase.Rules,
            description:
                "What Feature does to each of its entities every step, in one line: here, its speed eases toward rest.",
            run: (step) => {
                const { deltaSeconds } = step;
                updateEach(step, features, ([feature]) => {
                    if (feature.speed > 0)
                        feature.speed = Math.max(
                            0,
                            feature.speed - deltaSeconds,
                        );
                });
            },
        }),
    ],
}));

export interface FeatureProps {
    /** What speed means, and its unit. */
    speed: number;
}

export function Feature(props: FeatureProps) {
    useBehaviour(FeatureBehaviour, props);

    return null;
}
