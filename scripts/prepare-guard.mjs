/**
 * Guarded prepare script.
 *
 * When the library is installed from git into another project (e.g. as
 * "github:silviacremascoli/core-ui-library"), its devDependencies are not
 * present, so a build cannot run — in that case the committed `dist`
 * output is used and this script exits successfully.
 *
 * When working inside the library itself, devDependencies are available
 * and the regular build runs.
 */
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const require = createRequire(import.meta.url);

try {
  require.resolve("vite");
} catch {
  // Installed as a dependency elsewhere: use the committed dist.
  process.exit(0);
}

const result = spawnSync("npm", ["run", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});
process.exit(result.status ?? 0);
