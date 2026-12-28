// The rule for listing fan-made units (owner's ruling, 2026-12-18): units of one chassis name, one unit type and one tonnage are one entry, and the player picks
// the model inside it. Two creators' own designs that only share the name, type and tonnage stay apart (`own`; owner's ruling, 2026-12-27). A maker's own list holds one maker's units; the list of all fan units takes them from every maker under the same rule.

/** What puts two units under one chassis. */
export interface ChassisKey {
  readonly chassis: string;
  /** The type of unit: 'Mech, Vehicle, Aerospace fighter and so on. */
  readonly type: string;
  /** Its tonnage in words ("75 t"), or the weight class of battle armor. */
  readonly mass: string;
  /** Set where the name is another creator's too, but the chassis is not: it keeps the unit out of the other's entry. */
  readonly own?: string;
}

export interface ChassisGroup<T> extends ChassisKey {
  readonly key: string;
  /** At least one, in the order given. */
  readonly models: readonly [T, ...T[]];
}

export const massText = (tons: number): string => `${tons.toLocaleString("en-US")} t`;

/** The items under their chassis, each chassis where its first model stands in the list. */
export function groupByChassis<T>(items: readonly T[], keyOf: (item: T) => ChassisKey): ChassisGroup<T>[] {
  const groups = new Map<string, ChassisKey & { key: string; models: [T, ...T[]] }>();
  for (const item of items) {
    const { chassis, type, mass, own } = keyOf(item);
    const key = [chassis.trim().toLowerCase(), type, mass, ...(own === undefined ? [] : [own])].join("|");
    const held = groups.get(key);
    if (held === undefined) groups.set(key, { key, chassis, type, mass, ...(own === undefined ? {} : { own }), models: [item] });
    else held.models.push(item);
  }
  return [...groups.values()];
}

/** The bare base of an Omni is a choice in its entry, not a model. */
const isBase = (item: unknown): boolean => (item as { base?: boolean } | null)?.base === true;

/** "29 chassis, 41 models" */
export const countText = (groups: readonly ChassisGroup<unknown>[]): string => {
  const models = groups.reduce((sum, group) => sum + group.models.filter((one) => !isBase(one)).length, 0);
  return `${String(groups.length)} chassis, ${String(models)} ${models === 1 ? "model" : "models"}`;
};
