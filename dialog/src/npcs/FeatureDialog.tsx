import { Dialog, dialog, Interact } from "@spawnite/engine";

//  What Feature says to a player who presses Talk. A line reads a value as
//  {name}; {player} and {npc} are the engine's. The game's HUD draws it in
//  a DialogPanel.
const talk = dialog("feature", { herb: "moonleaf" })
    .node("hello", (node) =>
        node
            .say("Good day, {player}. I'm {npc}.")
            .choice("What do you gather?", "herbs")
            .choice("Goodbye.", "bye"),
    )
    .node("herbs", (node) =>
        node.say("Mostly {herb}, by the well.").choice("Thanks.", "bye"),
    )
    .node("bye", (node) => node.say("Safe roads.").end())
    .start("hello");

/** Feature's conversation: the Talk prompt and the tree it starts. Put it
 *  inside Feature's `<Npc>`. */
export function FeatureDialog() {
    return (
        <>
            <Interact prompt="Talk" />
            <Dialog tree={talk} />
        </>
    );
}
