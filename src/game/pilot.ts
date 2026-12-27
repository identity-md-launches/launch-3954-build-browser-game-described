// Plays the hall by itself behind the title screen: goes to the part the
// bookcase needs, takes it on the line, and keeps out from under the signs.
import type { Sim } from './sim';
import { LANES } from './tuning';

export function pilot(sim: Sim): void {
  if (sim.phase !== 'running') return;
  const target = sim.target();
  const near = -sim.speed * 0.9;
  let goal = target && target.z > near ? target.lane : sim.lane;
  // A sign that comes before the part: stand beside its lane until it has gone by.
  const sign = sim.signIn(goal);
  if (sign && sign.z > near && (!target || sign.z > target.z)) {
    goal = Math.abs(sim.lane - sign.lane) === 1 ? sim.lane : sign.lane > 0 ? sign.lane - 1 : Math.min(LANES - 1, sign.lane + 1);
  }
  if (goal !== sim.lane) sim.shift(Math.sign(goal - sim.lane));
  if (target && target.lane === sim.lane && Math.abs(target.z) < Math.max(0.25, sim.speed * 0.012)) sim.grab();
}
