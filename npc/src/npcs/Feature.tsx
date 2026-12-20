import {
    Dialog,
    dialog,
    Faction,
    Interact,
    Npc,
    NpcEvent,
    route,
    routines,
} from "@spawnite/engine";

//  Its day: a round with a stop at the well, a rest on the bench, and a
//  greeting for whoever comes close. Its conversation is below.
//  Each point is [x, y, z], or [x, z] standing on the ground.
const round = route({
    stall: [4, 0, -2],
    well: [6, 0, -6],
    herbs: [2, 0, -7],
});
const bench = route({ bench: [1, 0, -3] });

const day = routines("feature")
    .routine("morning", (r) =>
        r
            .walk(round, { pause: { well: 4 } })
            .wait(3)
            .then("rest"),
    )
    .routine("rest", (r) =>
        r
            .walk(bench)
            .wait({ between: [20, 40] })
            .then("morning"),
    )
    .routine("greet", (r) => r.face().say("Hello!").resume())
    .on(NpcEvent.Approached, "greet")
    .start("morning");

//  What it says to a player who presses Talk. A line reads a value as
//  {name}; {player} and {npc} are the engine's. The game's HUD draws it in
//  a DialogPanel.
const talk = dialog("feature", { herb: "moonleaf" })
    .node("hello", (n) =>
        n
            .say("Good day, {player}. I'm {npc}.")
            .choice("What do you gather?", "herbs")
            .choice("Goodbye.", "bye"),
    )
    .node("herbs", (n) =>
        n.say("Mostly {herb}, by the well.").choice("Thanks.", "bye"),
    )
    .node("bye", (n) => n.say("Safe roads.").end())
    .start("hello");

/** Feature, drawn as a capsule until `avatar` or `model` names a registered
 *  one. */
export function Feature() {
    return (
        <Npc
            name="Feature"
            title="Herbalist"
            level={5}
            faction={Faction.Friendly}
            position={[3, 0, -2]}
            routines={day}
        >
            <Interact prompt="Talk" />
            <Dialog tree={talk} />
        </Npc>
    );
}
