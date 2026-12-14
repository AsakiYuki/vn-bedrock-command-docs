// Checks every page in docs/ against Mojang's command metadata. Exit 1 on a problem.
// Usage: node scripts/check.mjs [path/to/mojang-commands.json]
// It proves names are Bedrock (commands, selector arguments, no Java forms) and that examples fit a real overload.
// It does NOT prove what a command does: that needs the game.
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { loadCommands, syntaxLines } from "./lib/commands.mjs"

const DOCS = path.join(path.dirname(fileURLToPath(import.meta.url)), "../docs")
const walk = dir =>
	readdirSync(dir, { withFileTypes: true }).flatMap(e =>
		e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : [],
	)

const { commands, enums } = await loadCommands(process.argv[2])
const BEDROCK_SELECTOR_ARGS = new Set(
	"x y z dx dy dz r rm rx rxm ry rym scores tag name type family l lm m c hasitem haspermission".split(" "),
)
const JAVA = [
	[/\bJava\b/, "mentions Java"],
	[/\bNBT\b/, "NBT"],
	[/\bdatapack/i, "datapack"],
	[/(?:^|\s)\/(data|attribute|bossbar|advancement|forceload|worldborder|team|trigger|defaultgamemode|seed|spectate|publish)\b/, "Java-only command"],
	[/[@\[,]\s*(limit|sort|distance|nbt|advancements|predicate|x_rotation|y_rotation|level|team|gamemode)=/, "Java selector argument"],
	[/execute (store|if data|if predicate|if biome|summon|on )/, "Java execute form"],
]

// A token count must fit one overload: POSITION is 3 tokens, free text and JSON are 1 or more
const width = p =>
	["POSITION", "POSITION_FLOAT"].includes(p.type.name)
		? [3, 3]
		: ["MESSAGE_ROOT", "MESSAGE", "CODEBUILDERARGS", "JSON_OBJECT"].includes(p.type.name)
			? [1, 99]
			: [1, 1]
const fits = (cmd, n) =>
	cmd.overloads.some(o => {
		let lo = 0
		let hi = 0
		for (const p of o.params) {
			const [a, b] = width(p)
			hi += b
			if (!p.is_optional) lo += a
		}
		return lo <= n && n <= hi
	})
const tokens = line => {
	const out = []
	let cur = ""
	let depth = 0
	let quoted = false
	for (const ch of line) {
		if (ch === '"') quoted = !quoted
		if (!quoted) {
			if ("[{".includes(ch)) depth++
			if ("]}".includes(ch)) depth--
			if (ch === " " && depth === 0) {
				if (cur) out.push(cur)
				cur = ""
				continue
			}
		}
		cur += ch
	}
	return cur ? [...out, cur] : out
}

let problems = 0
let flags = 0
const fail = (file, msg) => (problems++, console.log(`${path.relative(DOCS, file)}: ${msg}`))

for (const file of walk(DOCS)) {
	const md = readFileSync(file, "utf8")
	if (!/^---\ntitle: .+\n---/.test(md)) fail(file, "no frontmatter title")
	flags += (md.match(/CẦN KIỂM TRA/g) ?? []).length
	const name = /^lenh\/(.+)\.md$/.exec(path.relative(DOCS, file).replaceAll("\\", "/"))?.[1]
	const meta = new Set(name && commands.has(name) ? syntaxLines(commands.get(name), enums) : [])

	for (const [rx, label] of JAVA) {
		for (const m of md.replace(/^---[\s\S]*?---/, "").matchAll(new RegExp(rx, rx.flags + "gm")))
			fail(file, `Java? [${label}] ${m[0].trim()}`)
	}
	for (const sel of md.matchAll(/@[parsnie]+(?:nitiator)?\[([^\]]*)\]/g))
		for (const key of sel[1].matchAll(/(?:^|,)\s*([a-z_]+)\s*=/g))
			if (!BEDROCK_SELECTOR_ARGS.has(key[1])) fail(file, `unknown selector argument "${key[1]}"`)
	for (const m of md.matchAll(/`\/([a-z][a-z-]*)[ `]/g))
		if (!commands.has(m[1])) fail(file, `unknown command /${m[1]}`)

	const prose = md.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "")
	if (/<[^>\n]+>/.test(prose.replace(/^---[\s\S]*?---/, "").replace(/<!--[\s\S]*?-->/g, ""))) fail(file, "bare <...> outside backticks")

	for (const block of md.matchAll(/```[a-z]*\n([\s\S]*?)```/g)) {
		for (const raw of block[1].trim().split("\n")) {
			const line = raw.trim()
			const m = /^\/([A-Za-z\-_]+) ?(.*)$/.exec(line)
			if (!m) continue
			const cmd = commands.get(m[1])
			if (!cmd) {
				fail(file, `unknown command in a code block: ${line}`)
				continue
			}
			// placeholder lines (syntax blocks) must come from the metadata; real examples must fit an overload
			if (line.includes("<")) {
				if (m[1] === name && !meta.has(line) && !line.includes("|")) fail(file, `syntax not in the metadata: ${line}`)
			} else if (!line.includes("[") || /@[a-z]+\[/.test(line) || /\["/.test(line)) {
				if (!fits(cmd, tokens(m[2]).length)) fail(file, `example does not fit any overload: ${line}`)
			}
		}
	}
}

console.log(`${problems ? "FAILED" : "ok"}: ${problems} problem(s); ${flags} "CẦN KIỂM TRA" marker(s) left`)
process.exit(problems ? 1 : 0)
