import {
    Bar,
    Panel,
    Slot,
    Text,
    useHealth,
    useWatchedCharacter,
} from "@spawnite/engine";

/** What the Feature shows a player, in one line: here,
 *  the health of the character on the screen, the
 *  player's own or the one the player watches. */
export function Feature() {
    const character = useWatchedCharacter() ?? null;
    const health = useHealth(character);
    //  Nothing until the character has spawned with
    //  health to show.
    if (!health) return null;
    return (
        <Panel slot={Slot.Top} className="gap-1">
            <Text size="base">Feature</Text>
            <Bar
                label="Health"
                value={health.current}
                maximum={health.maximum}
                showValue
            />
        </Panel>
    );
}
