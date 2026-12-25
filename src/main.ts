import { Notice, Plugin } from "obsidian";

export default class EmptyPlugin extends Plugin {
  async onload(): Promise<void> {
    console.info("[obsidian-plugin-empty] loaded");

    this.addCommand({
      id: "empty-plugin-say-hello",
      name: "Say hello",
      callback: () => {
        new Notice("Hello from Obsidian Plugin Empty");
      }
    });
  }

  onunload(): void {
    console.info("[obsidian-plugin-empty] unloaded");
  }
}
