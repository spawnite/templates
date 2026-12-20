Feature is a behaviour: a child of an Entity that adds its trait, which its plugin's system runs over each step. `src/game.ts` lists the plugin, `feature()`.

| Prop  | Type   | Default  | What it means |
| ----- | ------ | -------- | ------------- |
| speed | number | required |               |

## Where it runs

Server: the room runs its system in a game with one, and the page's own step in a game played alone.

```tsx
import { Entity } from "@spawnite/engine";
import { Feature } from "../behaviours/feature.plugin";

<Entity>
    <Feature speed={1} />
</Entity>;
```
