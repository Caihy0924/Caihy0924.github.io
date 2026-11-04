/**
 * 一键发布：把当前改动提交并推到 GitHub，剩下的交给 Actions。
 * 用法：pnpm push
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function git(args, options = {}) {
	return execFileSync("git", args, { encoding: "utf8", ...options });
}

const branch = git(["branch", "--show-current"]).trim();
if (branch !== "main") {
	console.error(`当前分支是 ${branch || "(detached HEAD)"}，请先把改动合并到 main 再发布。`);
	process.exit(1);
}

const tracked = git(["diff", "--name-only", "HEAD"]);
const untracked = git(["ls-files", "--others", "--exclude-standard"]);
const changed = [...tracked.split("\n"), ...untracked.split("\n")]
	.map((line) => line.trim())
	.filter(Boolean);

if (changed.length === 0) {
	console.log("没有改动，不用提交。");
	process.exit(0);
}

const post = changed.find(
	(file) => file.startsWith("shirones/content/posts/") && file.endsWith(".md"),
);
const message = post
	? `post: ${path.basename(post).replace(/\.md$/, "")}`
	: `chore: 更新博客（${changed.length} 个文件）`;

console.log(`共 ${changed.length} 个文件有改动`);
changed.slice(0, 10).forEach((file) => console.log(`  ${file}`));
if (changed.length > 10) console.log(`  …还有 ${changed.length - 10} 个`);

git(["add", "-A"], { stdio: "inherit" });

const messageFile = path.join(os.tmpdir(), `blog-commit-${Date.now()}.txt`);
fs.writeFileSync(messageFile, message, "utf8");
try {
	git(["commit", "-F", messageFile], { stdio: "inherit" });
} finally {
	fs.rmSync(messageFile, { force: true });
}

git(["push"], { stdio: "inherit" });

console.log("");
console.log("已推送 ✅  一分半后上线：https://caihy0924.github.io/");
console.log("构建进度：https://github.com/Caihy0924/Caihy0924.github.io/actions");
