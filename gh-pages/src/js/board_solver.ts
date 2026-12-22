import { Board } from "./make_output";
import {
  CollectionGoal, MilestoneGoal, Obtainable,
  equal_obtainable, getStrictDependencies, removeAllDependents,
} from "./entities";
import { getLine, getRequiredGeo } from "./goal_utility";

export function isBoardValid(board: Board, goals: Obtainable[]): boolean {
  return board.players.every((player) => {
    const line = getLine(goals, player.line);
    const others = board.players
      .filter((p) => p !== player)
      .flatMap((p) => getLine(goals, p.line));
    const exclusions = [board.centerGoal, ...others];

    return isLineValid(line, exclusions, goals) && isGeoValid(line, exclusions, goals);
  });
}

function fail(reason: string): false {
  console.error(reason);
  return false;
}

function isLineValid(line: Obtainable[], exclusions: Obtainable[], goals: Obtainable[]): boolean {
  const basePool = exclusions.reduce(removeAllDependents, goals);

  return line.every((goal, step) => {
    // later squares on this line are off limits at this point
    const later = line.slice(step + 1);
    let pool = basePool;
    for (const g of later) {
      pool = removeAllDependents(pool, g).map((p) =>
        equal_obtainable(p, g) ? { ...p, choosable: false } : p);
    }
    const byName = new Map(pool.map((g) => [g.name, g]));

    // this square and all earlier ones must still be possible
    const done = line.slice(0, step + 1).map((g) => byName.get(g.name)!);
    for (const g of done) {
      if (!g.choosable) return fail(`cannot complete ${g.name} at step ${step + 1}`);

      if (g.goalKind === "CollectionGoal") {
        const c = g as CollectionGoal;
        const open = c.collectionItems.filter((i) => byName.get(i.name)?.choosable);
        if (open.length < c.count) {
          return fail(`${c.name}: only ${open.length} of ${c.count} items available`);
        }
      }
    }

    // everything the player cannot avoid obtaining by now
    const forced = new Set<string>();
    for (const g of done) {
      forced.add(g.name);
      for (const dep of getStrictDependencies(pool, g)) forced.add(dep.name);
    }

    // no forbidden collection may be completed along the way
    for (const banned of [...exclusions, ...later]) {
      if (banned.goalKind !== "CollectionGoal") continue;
      const target = banned as CollectionGoal;
      const inTarget = new Set(target.collectionItems.map((i) => i.name));

      if ([...inTarget].filter((n) => forced.has(n)).length >= target.count) {
        return fail(`forced items complete ${target.name}`);
      }

      // a collection on this line may have too few items outside the banned one
      for (const g of done) {
        if (g.goalKind !== "CollectionGoal") continue;
        const own = g as CollectionGoal;
        const outside = own.collectionItems.filter((i) => !inTarget.has(i.name)).length;
        if (own.count - outside >= target.count) {
          return fail(`completing ${own.name} also completes ${target.name}`);
        }
      }
    }
    return true;
  });
}

function geoBound(g: Obtainable): number {
  const m = g as MilestoneGoal;
  return g.goalKind === "MilestoneGoal" && m.milestoneType === "geo" ? m.milestone : Infinity;
}

function isGeoValid(line: Obtainable[], exclusions: Obtainable[], goals: Obtainable[]): boolean {
  const totals = getRequiredGeo(line, goals, exclusions.map((g) => g.name));
  if (totals.length < line.length) return fail(`no legal route to ${line[totals.length].name}`);

  const lineTotal = totals[totals.length - 1] ?? 0;
  const marked = exclusions.find((g) => lineTotal >= geoBound(g));
  if (marked) return fail(`spending ${lineTotal} geo marks ${marked.name}`);

  const early = line.find((g, i) => i > 0 && totals[i - 1] >= geoBound(g));
  if (early) return fail(`${early.name} completes too early`);
  return true;
}