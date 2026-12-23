# Spawnite templates

This repository holds the files `spawnite add <item>` writes into a [Spawnite](https://wiki.spawnite.com) game, one folder per item, with `Feature` as the placeholder name. Each folder is what `add` writes at release 0.2.3 of the `@spawnite` packages, so the files match the packages you install.

## Add a part to your game

Inside your game, run `add` with the item and a name:

```sh
npx -y @spawnite/cli add entity Crate
```

The command writes the entity with `Feature` renamed to `Crate`, and `feature` to `crate`. A map takes its name the same way, such as `npx -y @spawnite/cli add map arena`. [Scaffold files](https://wiki.spawnite.com/platform/templates/) shows each file and what it is for.

## The items

Each row is a folder of this repository, and `spawnite add` takes its name:

| Folder | What it holds |
| --- | --- |
| `behaviour` | A behaviour of the game's own in src/behaviours/\<name\>.plugin.tsx: its trait, the component that adds it to an Entity, the system that runs it every step and its plugin, which the tool lists in src/game.ts, with its wiki page stub. |
| `entity` | An entity component in src/entities/\<Name\>.tsx: a mesh with a Spin to start from. |
| `npc` | An NPC in src/npcs/\<Name\>.tsx: a named character on routines() walking a route, with a greeting and a short conversation, with its wiki page stub. |
| `dialog` | A conversation for an NPC the game has, in src/npcs/\<Npc\>Dialog.tsx: a Talk prompt and a short dialog() tree. |
| `scene` | A scene in src/scenes/\<Name\>.tsx with a world, the player and a camera, with its wiki page stub. |
| `panel` | A devtools panel in src/devtools/\<Name\>Panel.tsx. |
| `hud` | A HUD part in src/hud/\<Name\>.tsx: a Panel in a slot of the screen holding a Text and the player's health Bar. |
| `shader` | A shader in src/shaders/\<Name\>.tsx: a \<Name\>Material of three/tsl nodes, drawn on the mesh it sits in. |
| `map` | A map in src/maps/\<name\>.json: flat and empty, a copy of the engine's meadow, or a block map. |

The games these items build are in [spawnite/examples](https://github.com/spawnite/examples). Each release replaces every folder here whole, so a change sent to this repository does not last.

## License

The code in this repository is under the MIT No Attribution License (MIT-0), as [LICENSE](LICENSE) says. You may copy it, change it and ship it, with no credit required. The `@spawnite` packages it imports are under the [Spawnite License 1.0](https://spawnite.com/license/1.0), which [License](https://wiki.spawnite.com/platform/license/) summarizes in plain words.
