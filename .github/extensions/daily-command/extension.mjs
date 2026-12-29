// Daily command canvas. Launch history lives outside the repository,
// in $COPILOT_HOME/extensions/daily-command/artifacts/.

import { readFile } from "node:fs/promises";
import { CanvasError, createCanvas, joinSession } from "@github/copilot-sdk/extension";
import { updateState } from "./data.mjs";
import { createPanel } from "./panel.mjs";

const manifest = JSON.parse(await readFile(new URL("./extension.json", import.meta.url), "utf8"));
const panels = new Map(); // instanceId -> Promise<panel>
let session;

async function panelFor(ctx) {
    if (!panels.has(ctx.instanceId)) panels.set(ctx.instanceId, createPanel(ctx.instanceId));
    const panel = await panels.get(ctx.instanceId);
    panel.session = session;
    panel.cwd = ctx.session?.workingDirectory ?? panel.cwd;
    return panel;
}

const actionHandlers = {
    get_brief: async (ctx) => (await (await panelFor(ctx)).brief(true)).markdown,
    update_session: async (ctx) => {
        const panel = await panelFor(ctx);
        const { key, ...changes } = ctx.input;
        await updateState(await panel.repoName(), (state) => {
            if (!Object.hasOwn(state.launches, key)) {
                throw new CanvasError("unknown_session", `No launch is recorded for ${key}.`);
            }
            Object.assign(state.launches[key], changes, { updatedAt: new Date().toISOString() });
        });
        return { updated: key };
    },
};

const [declaration] = manifest.canvases;

session = await joinSession({
    canvases: [
        createCanvas({
            ...declaration,
            actions: declaration.actions.map((action) => ({ ...action, handler: actionHandlers[action.name] })),
            open: async (ctx) => ({ title: declaration.displayName, url: (await panelFor(ctx)).url }),
            onClose: async (ctx) => {
                const panel = panels.get(ctx.instanceId);
                panels.delete(ctx.instanceId);
                await (await panel)?.close();
            },
        }),
    ],
});
