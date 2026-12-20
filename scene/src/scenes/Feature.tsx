import {
    Camera,
    CameraTarget,
    CharacterSpawn,
    destroy,
    Hud,
    Panel,
    PanelVariant,
    Slot,
    spawn,
    defineMachine,
    Text,
    useAuthorityEffect,
    useHas,
    useQueryFirst,
    Landscape,
} from "@spawnite/engine";
import { noon } from "@spawnite/engine/looks/noon";

//  A room and `spawnite simulate` load this file alone, so it exports the
//  game's plugins.
export { game } from "../game";

/** The feature scene's phases: an intro of three seconds, then play. Each
 *  state is a tag, so a system finds the scene in play with
 *  `world.queryFirst(FeatureMachine.is.playing)`, and moves it on with
 *  `FeatureMachine.send`. Add a state for each phase the scene has. */
export const FeatureMachine = defineMachine({
    id: "feature",
    description: "The feature scene's phases: an intro, then play.",
    initial: "intro",
    states: {
        intro: { wait: { seconds: 3, then: "playing" } },
        playing: {},
    },
});

/** Spawns the scene's phases on an entity of their own as the scene
 *  opens, as Match spawns its match, and takes them away as it closes. A
 *  page in a room reads the room's, which its stream brings. */
function FeaturePhases() {
    useAuthorityEffect((authority) => {
        const phases = spawn(authority, { traits: [FeatureMachine.trait] });
        return () => destroy(authority, phases);
    }, []);

    return null;
}

/** The line at the bottom, which reads the phase from its tag. */
function FeatureHint() {
    const phases = useQueryFirst(FeatureMachine.trait);
    const intro = useHas(phases, FeatureMachine.is.intro);

    return (
        <Hud>
            <Panel slot={Slot.Bottom} variant={PanelVariant.Glass}>
                <Text>{intro ? "Get ready" : "Feature"}</Text>
            </Panel>
        </Hud>
    );
}

/** What happens in the feature scene, in one line. The noon look lights
 *  it: its sky and exposure by the hour, and the fog, grade and
 *  post-processing the daylight rig alone leaves out; pick another look
 *  or override its values as the looks page says. */
export function Feature() {
    return (
        <Landscape map="meadow" look={noon}>
            <FeaturePhases />
            <CharacterSpawn />
            <Camera follow={CameraTarget.ViewTarget} />
            <FeatureHint />
        </Landscape>
    );
}
