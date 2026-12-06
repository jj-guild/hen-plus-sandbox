import { getCollection, type CollectionEntry } from "astro:content";

export type Strategy = CollectionEntry<"strategies">;

// `counteredBy` is never authored in front matter: it is derived here from the
// `counters` edges of every other strategy.

export async function getStrategiesWithCounters(): Promise<
  Array<Strategy & { data: Strategy["data"] & { counteredBy: string[] } }>
> {
  const strategies = await getCollection("strategies");
  const counteredBy = new Map<string, string[]>();
  for (const strategy of strategies) {
    for (const target of strategy.data.counters) {
      const list = counteredBy.get(target) ?? [];
      list.push(strategy.id);
      counteredBy.set(target, list);
    }
  }
  return strategies.map((strategy) => ({
    ...strategy,
    data: {
      ...strategy.data,
      counteredBy: (counteredBy.get(strategy.id) ?? []).sort(),
    },
  }));
}

export async function getStrategyIndex() {
  const strategies = await getStrategiesWithCounters();
  return new Map(strategies.map((strategy) => [strategy.id, strategy]));
}
