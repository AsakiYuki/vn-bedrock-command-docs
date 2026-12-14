// Prints the "Cú pháp" block of a page from Mojang's command metadata, so syntax is never typed by hand.
// Usage: node scripts/syntax.mjs <command> [path/to/mojang-commands.json]
import { loadCommands, syntaxLines } from "./lib/commands.mjs"

const [name, file] = process.argv.slice(2)
if (!name) throw new Error("usage: syntax.mjs <command> [mojang-commands.json]")

const { commands, enums } = await loadCommands(file)
const cmd = commands.get(name)
if (!cmd) throw new Error(`no command "${name}"`)

const aliases = cmd.aliases?.map(a => a.name).join(", ") || "-"
console.log(
	`<!-- metadata: ${cmd.description} | permission_level ${cmd.permission_level} | cheats ${cmd.requires_cheats} | aliases ${aliases} -->`,
)
console.log("```mccommand\n" + syntaxLines(cmd, enums).join("\n") + "\n```")
// Big enums (BLOCK, ITEM, ...) are not worth printing: show the first few and the count
const used = [...new Set(cmd.overloads.flatMap(o => o.params.map(p => p.type.name)))]
	.map(k => [k, enums.get(k.toLowerCase())])
	.filter(([, v]) => v && v.length > 1)
for (const [k, v] of used)
	console.log(`\n${k}: ${v.length > 40 ? `${v.slice(0, 8).join(", ")}, ... (${v.length} values)` : v.join(", ")}`)
