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

const TYPES = {
	entity: async () => ({
		columns: ["ID", "Name"],
		rows: withNames(await names("mojang-entities"), id => [`entity.${id}.name`]),
	}),
	item: async () => ({
		columns: ["ID", "Name"],
		rows: withNames(await names("mojang-items"), id => [`item.${id}.name`, `tile.${id}.name`]),
	}),
	block: async () => ({
		columns: ["ID", "Name"],
		rows: withNames(await names("mojang-blocks"), id => [`tile.${id}.name`]),
	}),
	effect: async () => ({
		columns: ["ID", "Name"],
		rows: withNames(await names("mojang-effects"), id => [`effect.${id}`]),
	}),
	enchantment: async () => ({
		columns: ["ID", "Name"],
		rows: withNames(await names("mojang-enchantments"), id => [`enchantment.${id}`]),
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
		return { columns: ["ID"], rows: sorted(Object.keys(d.sound_definitions ?? d).map(i => [i])) }
	},
}

mkdirSync(OUT, { recursive: true })
for (const type of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(TYPES)) {
	if (!TYPES[type]) throw new Error(`unknown type "${type}" (${Object.keys(TYPES).join(", ")})`)
	const data = await TYPES[type]()
	writeFileSync(path.join(OUT, `${type}.json`), JSON.stringify(data) + "\n")
	console.log(`${type}: ${data.rows.length} rows, e.g. ${JSON.stringify(data.rows[Math.floor(data.rows.length / 3)])}`)
}
