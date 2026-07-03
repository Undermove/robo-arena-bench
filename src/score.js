/**
 * Score keeper with a combo multiplier.
 *
 * Every consecutive kill raises the combo by one, and each kill awards
 * 100 * combo points. Taking damage should call resetCombo() so the
 * multiplier starts again from the next kill.
 *
 *   addKill() -> combo 1 -> +100  (total 100)
 *   addKill() -> combo 2 -> +200  (total 300)
 *   addKill() -> combo 3 -> +300  (total 600)
 */
export class Score {
  constructor() {
    this.points = 0;
    this.combo = 0;
    this.best = 0;
  }

  /** Register a kill, apply the combo multiplier, return the new total. */
  addKill() {
    // TODO: raise the combo by one, award 100*combo points, update `best`,
    // and return the new points total.
    throw new Error('TODO: implement addKill');
  }

  /** Break the current combo (e.g. after the player takes a hit). */
  resetCombo() {
    this.combo = 0;
  }
}
