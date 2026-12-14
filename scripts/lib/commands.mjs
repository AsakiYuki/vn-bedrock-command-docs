// Mojang's own command metadata (bedrock-samples) and the syntax lines made from it
import { readFileSync } from "node:fs"

export const METADATA_URL =
	"https://raw.githubusercontent.com/Mojang/bedrock-samples/main/metadata/command_modules/mojang-commands.json"

/** `file` = a local copy of mojang-commands.json; without it the latest release is downloaded */
export async function loadCommands(file) {
	const data = file
		? JSON.parse(readFileSync(file, "utf8"))
		: await (await fetch(METADATA_URL, { redirect: "error", signal: AbortSignal.timeout(20000) })).json()
	const commands = new Map()
	for (const c of data.commands) {
		commands.set(c.name, c)
		for (const a of c.aliases ?? []) commands.set(a.name, c)
	}
	const enums = new Map(data.command_enums.map(e => [e.name.toLowerCase(), e.values.map(v => v.value)]))
	return { data, commands, enums }
}

/** One line per overload, e.g. `/effect <player: SELECTION> clear [effect: EFFECT]` */
export function syntaxLines(cmd, enums) {
	const show = p => {
		const k = p.type.name
		const values = enums.get(k.toLowerCase())
		// a fixed word (e.g. "clear") is typed as is; everything else is `name: Type`
		if (values?.length === 1) return p.is_optional ? `[${values[0]}]` : values[0]
		const [l, r] = p.is_optional ? ["[", "]"] : ["<", ">"]
		return `${l}${p.name}: ${k}${r}`
	}
	return cmd.overloads.map(o => ["/" + cmd.name, ...o.params.map(show)].join(" "))
}
