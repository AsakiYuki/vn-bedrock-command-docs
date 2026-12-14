// Writes docs/data/<type>.json (the ID lists behind docs/id/*.md) from Mojang's bedrock-samples.
// Usage: node scripts/ids.mjs [type ...]     (no type = all)
// Each file is { columns: [...], rows: [[...], ...] }; the first column is the ID.
import { mkdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { loadCommands } from "./lib/commands.mjs"

const RAW = "https://raw.githubusercontent.com/Mojang/bedrock-samples/main"
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../docs/data")
const get = async url => {
	const r = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30000) })
	if (!r.ok) throw new Error(`${r.status} ${url}`)
	return r
}
const json = async p => (await get(`${RAW}/${p}`)).json()
// Mojang's texture files start with a // comment line
const jsonc = async p => JSON.parse((await (await get(`${RAW}/${p}`)).text()).replace(/^\s*\/\/.*$/gm, ""))
const names = async p => (await json(`metadata/vanilladata_modules/${p}.json`)).data_items.map(i => i.name)
const short = id => id.replace(/^minecraft:/, "")

// en_US.lang: key=value, '#' starts a comment
const lang = new Map()
for (const line of (await (await get(`${RAW}/resource_pack/texts/en_US.lang`)).text()).split("\n")) {
	const m = /^([^#=\s][^=]*)=([^\t#]*)/.exec(line)
	if (m) lang.set(m[1].trim(), m[2].trim())
}
const humanize = id =>
	id
		.split("_")
		.map(w => w[0].toUpperCase() + w.slice(1))
		.join(" ")
const nameOf = (id, ...keys) => keys.map(k => lang.get(k)).find(Boolean) ?? humanize(id)

const sorted = rows => rows.sort((a, b) => a[0].localeCompare(b[0]))
const withNames = (list, keys) => sorted(list.map(short).map(id => [id, nameOf(id, ...keys(id))]))

// bedrock-samples files of a folder, read for the "identifier" inside (particles, fogs)
async function identifiers(dir) {
	const tree = await (await get("https://api.github.com/repos/Mojang/bedrock-samples/git/trees/main?recursive=1")).json()
	const files = tree.tree.filter(t => t.path.startsWith(`resource_pack/${dir}/`) && t.path.endsWith(".json")).map(t => t.path)
	const ids = []
	for (let i = 0; i < files.length; i += 10)
		await Promise.all(
			files.slice(i, i + 10).map(async f => {
				const m = /"identifier"\s*:\s*"([^"]+)"/.exec(await (await get(`${RAW}/${f}`)).text())
				if (m) ids.push(m[1])
			}),
		)
	return [...new Set(ids)]
}

// Extra cell after the visible columns: texture path (no extension), used by the site as an icon.
const first = t => (Array.isArray(t) ? first(t[0]) : typeof t === "object" && t ? first(t.path) : t)
const itemTextures = async () => {
	const d = (await jsonc("resource_pack/textures/item_texture.json")).texture_data
	// Many item IDs have no key in item_texture.json (the game hardcodes them), so also try texture files by name
	const tree = await (await get("https://api.github.com/repos/Mojang/bedrock-samples/git/trees/main?recursive=1")).json()
	const files = new Set(tree.tree.map(t => t.path).filter(p => p.startsWith("resource_pack/textures/items/") && p.endsWith(".png")).map(p => p.slice(14, -4)))
	const guesses = id => {
		const alt = id.replace(/^golden_/, "gold_").replace(/^wooden_/, "wood_")
		const [a, ...rest] = id.split("_")
		return [id, alt, `${rest.join("_")}_${a}`, `${alt.split("_").slice(1).join("_")}_${alt.split("_")[0]}`]
	}
	return id => first(d[id]?.textures) ?? guesses(id).map(g => `textures/items/${g}`).find(g => files.has(g))
}
const blockTextures = async () => {
	const terrain = (await jsonc("resource_pack/textures/terrain_texture.json")).texture_data
	const blocks = await jsonc("resource_pack/blocks.json")
	return id => {
		const t = blocks[id]?.textures
		const key = typeof t === "object" && t ? (t.up ?? t.side ?? Object.values(t)[0]) : t
		return first(terrain[key]?.textures)
	}
}
const withIcon = (rows, icon) => rows.map(r => (icon(r[0]) ? [...r, icon(r[0])] : r))

// Mojang's data has no max levels (the game hardcodes them), so this table is by hand. Check it against /enchant when a version adds one.
const MAX_LEVEL = Object.fromEntries(
	Object.entries({
		1: "aqua_affinity binding bow_infinity channeling flame mending multishot silk_touch vanishing",
		2: "fire_aspect frost_walker knockback punch",
		3: "depth_strider fortune looting loyalty luck_of_the_sea lunge lure quick_charge respiration riptide soul_speed swift_sneak thorns unbreaking wind_burst",
		4: "blast_protection breach feather_falling fire_protection piercing projectile_protection protection",
		5: "bane_of_arthropods density efficiency impaling power sharpness smite",
	}).flatMap(([n, ids]) => ids.split(" ").map(id => [id, n])),
)

const TYPES = {
	entity: async () => {
		const tex = await itemTextures() // the spawn egg stands in for the entity
		return {
			columns: ["ID", "Name"],
			rows: withIcon(withNames(await names("mojang-entities"), id => [`entity.${id}.name`]), id => tex(`spawn_egg_${id}`)),
		}
	},
	item: async () => {
		const [items, blocks] = [await itemTextures(), await blockTextures()]
		return {
			columns: ["ID", "Name"],
			rows: withIcon(
				withNames(await names("mojang-items"), id => [`item.${id}.name`, `tile.${id}.name`]),
				id => items(id) ?? items(`${id}_spawn_egg`) ?? blocks(id),
			),
		}
	},
	block: async () => {
		const tex = await blockTextures()
		return {
			columns: ["ID", "Name"],
			rows: withIcon(withNames(await names("mojang-blocks"), id => [`tile.${id}.name`]), tex),
		}
	},
	effect: async () => ({
		columns: ["ID", "Name"],
		rows: withNames(await names("mojang-effects"), id => [`effect.${id}`]),
	}),
	enchantment: async () => ({
		columns: ["ID", "Name", "Max level"],
		rows: withNames(await names("mojang-enchantments"), id => [`enchantment.${id}`]).map(r => [...r, MAX_LEVEL[r[0]] ?? "?"]),
	}),
	biome: async () => ({ columns: ["ID", "Name"], rows: withNames(await names("mojang-biomes"), () => []) }),
	blockstate: async () => {
		const props = (await json("metadata/vanilladata_modules/mojang-blocks.json")).block_properties
		return {
			columns: ["State", "Type", "Values"],
			rows: sorted(props.map(p => [p.name, p.type, p.values.map(v => String(v.value)).join(", ")])),
		}
	},
	gamerule: async () => {
		const { enums } = await loadCommands()
		return {
			columns: ["Game rule", "Type"],
			rows: sorted([
				...enums.get("boolgamerule").map(r => [r, "true / false"]),
				...enums.get("intgamerule").map(r => [r, "integer"]),
			]),
		}
	},
	particle: async () => ({ columns: ["ID"], rows: sorted((await identifiers("particles")).map(i => [i])) }),
	fog: async () => ({ columns: ["ID"], rows: sorted((await identifiers("fogs")).map(i => [i])) }),
	sound: async () => {
		const d = await json("resource_pack/sounds/sound_definitions.json")
		const defs = d.sound_definitions ?? d
		// Extra cell: the sample files ("|"-separated, no extension) the game picks from
		// bedrock-samples ships only part of the sound files, so keep just those that exist (the site fetches ".fsb")
		const tree = await (await get("https://api.github.com/repos/Mojang/bedrock-samples/git/trees/main?recursive=1")).json()
		const have = new Set(tree.tree.map(t => t.path).filter(p => p.endsWith(".fsb")).map(p => p.slice(14, -4)))
		const files = id =>
			(defs[id].sounds ?? [])
				.map(x => (typeof x === "string" ? x : x.name))
				.filter(f => f && have.has(f))
				.join("|")
		return { columns: ["ID", "Variants"], rows: sorted(Object.keys(defs).map(i => [i, String((defs[i].sounds ?? []).length), files(i)].filter((c, n) => n < 2 || c))) }
	},
}

mkdirSync(OUT, { recursive: true })
for (const type of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(TYPES)) {
	if (!TYPES[type]) throw new Error(`unknown type "${type}" (${Object.keys(TYPES).join(", ")})`)
	const data = await TYPES[type]()
	writeFileSync(path.join(OUT, `${type}.json`), JSON.stringify(data) + "\n")
	console.log(`${type}: ${data.rows.length} rows, e.g. ${JSON.stringify(data.rows[Math.floor(data.rows.length / 3)])}`)
}
