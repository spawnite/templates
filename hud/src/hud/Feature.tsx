import {
    Bar,
    Panel,
    Slot,
    Text,
    useHealth,
    useCharacter,
} from "@spawnite/engine";

/** What the Feature shows a player, in one line: here,
 *  the character's health. */
export function Feature() {
    const character = useCharacter() ?? null;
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
