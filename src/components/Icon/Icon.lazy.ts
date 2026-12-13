/**
 * Lazy access to the Font Awesome icon registry.
 *
 * The registry bundles every Free icon (~2,100+ definitions), so importing it
 * statically from the framework adapters would pull all icons into every
 * consumer's bundle, even when no Icon component is ever rendered. This module
 * loads the registry through a dynamic import on first use, which keeps it in
 * a separate chunk that is only fetched when an icon is actually resolved.
 *
 * The load promise is shared, so concurrent icon mounts trigger exactly one
 * registry download.
 */
type RegistryModule = typeof import('./Icon.registry');

let registryPromise: Promise<RegistryModule> | null = null;

/** Loads the icon registry once; subsequent calls share the same promise. */
export function loadIconRegistry(): Promise<RegistryModule> {
  registryPromise ??= import('./Icon.registry');
  return registryPromise;
}

/**
 * Resolves the SVG markup for a registered Font Awesome icon name.
 * Asynchronous by design: the first call loads the registry chunk, all
 * later calls resolve from the cached module.
 */
export async function resolveIconMarkupAsync(name: string): Promise<string | undefined> {
  const registry = await loadIconRegistry();
  return registry.resolveIconMarkup(name);
}
