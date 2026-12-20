Feature is a scene: a world and its UI, active one at a time.

## Reached from

Which scene calls `scenes.go("feature")`, and why.

## What is in it

- The player's character and a camera that follows the character.
- The noon look on the landscape: its sky, fog, exposure and post-processing. Change `look` to another look, or override its values, as [looks](/engine/graphics/looks/) says.

## Its phases

`FeatureMachine` holds the scene's phases, which the dump, the devtools and the AI tree show under `feature`.

| State     | What it means          | Moves on                      |
| --------- | ---------------------- | ----------------------------- |
| `intro`   | The player gets ready. | To `playing` after 3 seconds. |
| `playing` | The scene is in play.  | Stays until the scene closes. |
