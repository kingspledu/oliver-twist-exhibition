import * as THREE from 'three';

// Adjacency graph of the 12 rooms with exact doorway centers so the tour ALWAYS walks through real doors
const ROOM_GRAPH = {
  lobby: [{ to: 'hall', door: [0, 20] }],
  hall: [
    { to: 'lobby', door: [0, 20] },
    { to: 'chairs', door: [-5, 13] },
    { to: 'stacks', door: [5, 13] },
    { to: 'crowd', door: [-5, 2] },
    { to: 'tunnel', door: [5, 2] },
    { to: 'songs', door: [-5, -10] },
    { to: 'lamps', door: [5, -10] },
    { to: 'next', door: [0, -20] },
  ],
  chairs: [{ to: 'hall', door: [-5, 13] }],
  stacks: [
    { to: 'hall', door: [5, 13] },
    { to: 'ocean', door: [19, 13] },
  ],
  ocean: [{ to: 'stacks', door: [19, 13] }],
  crowd: [
    { to: 'hall', door: [-5, 2] },
    { to: 'works', door: [-19, 2] },
  ],
  works: [{ to: 'crowd', door: [-19, 2] }],
  tunnel: [{ to: 'hall', door: [5, 2] }],
  songs: [{ to: 'hall', door: [-5, -10] }],
  lamps: [
    { to: 'hall', door: [5, -10] },
    { to: 'journal', door: [19, -10] },
  ],
  journal: [{ to: 'lamps', door: [19, -10] }],
  next: [{ to: 'hall', door: [0, -20] }],
};

// Natural museum walking order that minimizes backtracking
export const TOUR_ORDER = [
  'lobby',
  'hall',
  'chairs',
  'crowd',
  'works',
  'songs',
  'stacks',
  'ocean',
  'tunnel',
  'lamps',
  'journal',
  'next',
];

function findRoomPath(fromId, toId) {
  if (fromId === toId) return [];
  const queue = [[fromId, []]];
  const visited = new Set([fromId]);
  while (queue.length > 0) {
    const [cur, edges] = queue.shift();
    for (const edge of ROOM_GRAPH[cur] || []) {
      if (visited.has(edge.to)) continue;
      const nextEdges = [...edges, edge];
      if (edge.to === toId) return nextEdges;
      visited.add(edge.to);
      queue.push([edge.to, nextEdges]);
    }
  }
  return [];
}

function shortestAngleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export class SlowTourController {
  constructor(rooms, onStepUI, onFinishAll) {
    this.rooms = rooms;
    this.roomMap = new Map(rooms.map((r) => [r.id, r]));
    this.onStepUI = onStepUI;
    this.onFinishAll = onFinishAll;

    this.active = false;
    this.stepIdx = 0;
    this.waypoints = [];
    this.currentWpIdx = 0;
    this.arrived = false;
    this.targetLookYaw = 0;
    this.walkPhase = 0;
    this.currentSpeed = 0;
    this.dwellTime = 0;

    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.narrationStarted = false;
    this.autoAdvanceTimer = null;
    this.muted = false;
  }

  start(currentPos, currentRoomId) {
    this.active = true;
    this.stepIdx = 0;
    this.goToStep(0, currentPos, currentRoomId);
  }

  next(currentPos, currentRoomId) {
    if (!this.active) return;
    this.clearTimers();
    this.stopAudio();
    const nextIdx = this.stepIdx + 1;
    if (nextIdx >= TOUR_ORDER.length) {
      this.stop();
      if (this.onFinishAll) this.onFinishAll();
      return;
    }
    this.goToStep(nextIdx, currentPos, currentRoomId);
  }

  goToStep(idx, currentPos, currentRoomId) {
    this.clearTimers();
    this.stopAudio();
    this.stepIdx = idx % TOUR_ORDER.length;
    const targetRoomId = TOUR_ORDER[this.stepIdx];
    const targetRoom = this.roomMap.get(targetRoomId);
    if (!targetRoom) return;

    // Build smooth doorway-following waypoints from current position to target room
    const edges = findRoomPath(currentRoomId || 'lobby', targetRoomId);
    const pts = [];
    for (const e of edges) {
      // Approach door cleanly from corridor spine when traversing hall
      if (e.to === 'hall' || currentRoomId === 'hall') {
        pts.push(new THREE.Vector3(e.door[0], 1.65, e.door[1]));
        if (e.to === 'hall') {
          pts.push(new THREE.Vector3(0, 1.65, e.door[1]));
        }
      } else {
        pts.push(new THREE.Vector3(e.door[0], 1.65, e.door[1]));
      }
    }
    // Add final viewing spot inside target room
    pts.push(new THREE.Vector3(targetRoom.spawn[0], 1.65, targetRoom.spawn[2]));

    // Deduplicate waypoints that are too close together
    this.waypoints = [];
    let prev = currentPos.clone();
    for (const p of pts) {
      if (prev.distanceTo(p) > 0.65) {
        this.waypoints.push(p);
        prev = p;
      }
    }
    if (this.waypoints.length === 0) {
      this.waypoints.push(new THREE.Vector3(targetRoom.spawn[0], 1.65, targetRoom.spawn[2]));
    }

    this.currentWpIdx = 0;
    this.arrived = false;
    this.narrationStarted = false;
    this.dwellTime = 0;

    const dx = targetRoom.lookAt[0] - targetRoom.spawn[0];
    const dz = targetRoom.lookAt[2] - targetRoom.spawn[2];
    this.targetLookYaw = Math.atan2(-dx, -dz);

    if (this.onStepUI) {
      this.onStepUI(this.stepIdx, TOUR_ORDER.length, targetRoom);
    }

    // If we are already very close to the target room (e.g., Lobby at start), begin narration promptly
    if (currentRoomId === targetRoomId) {
      this.startNarration(targetRoomId, currentPos);
    }
  }

  startNarration(roomId, currentPos) {
    if (this.narrationStarted || !this.active) return;
    this.narrationStarted = true;
    if (this.muted) {
      this.scheduleAutoAdvance(currentPos, roomId, 6500);
      return;
    }

    this.audio.src = `./audio/${roomId}.wav`;
    this.audio.currentTime = 0;
    this.audio.volume = 0.92;
    this.audio.onended = () => {
      if (!this.active) return;
      this.scheduleAutoAdvance(currentPos, roomId, 2000);
    };
    this.audio.onerror = () => {
      if (!this.active) return;
      if (this.audio.src.endsWith('.wav')) {
        this.audio.src = `./audio/${roomId}.mp3`;
        this.audio.play().catch(() => this.scheduleAutoAdvance(currentPos, roomId, 7000));
        return;
      }
      this.scheduleAutoAdvance(currentPos, roomId, 7000);
    };
    this.audio.play().catch(() => {
      if (!this.active) return;
      this.scheduleAutoAdvance(currentPos, roomId, 7000);
    });
  }

  scheduleAutoAdvance(posRef, roomId, delayMs) {
    this.clearTimers();
    this.autoAdvanceTimer = setTimeout(() => {
      if (!this.active) return;
      this.next(posRef, roomId);
    }, delayMs);
  }

  setMuted(muted) {
    this.muted = muted;
    this.audio.muted = muted;
  }

  stopAudio() {
    this.audio.onended = null;
    this.audio.onerror = null;
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch {}
  }

  clearTimers() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
      this.autoAdvanceTimer = null;
    }
  }

  stop() {
    this.active = false;
    this.clearTimers();
    this.stopAudio();
    this.waypoints = [];
    this.currentSpeed = 0;
  }

  // Called every animation frame while tour is active; returns { yaw, pitch } updates
  update(dt, cameraPos, currentYaw, currentPitch, detectedRoomId) {
    if (!this.active) return null;
    const targetRoomId = TOUR_ORDER[this.stepIdx];

    // Trigger narration as soon as visitor steps into the target room
    if (!this.narrationStarted && detectedRoomId === targetRoomId) {
      this.startNarration(targetRoomId, cameraPos);
    }

    if (!this.arrived && this.currentWpIdx < this.waypoints.length) {
      const wp = this.waypoints[this.currentWpIdx];
      const dx = wp.x - cameraPos.x;
      const dz = wp.z - cameraPos.z;
      const dist = Math.hypot(dx, dz);

      const isFinalWp = this.currentWpIdx === this.waypoints.length - 1;
      const stopRadius = isFinalWp ? 0.25 : 0.65;

      if (dist <= stopRadius) {
        this.currentWpIdx++;
        if (this.currentWpIdx >= this.waypoints.length) {
          this.arrived = true;
          this.startNarration(targetRoomId, cameraPos);
        }
      } else {
        // Calm, unhurried museum strolling pace (~1.85 m/s max, gentle slow-down on approach)
        const desiredSpeed = isFinalWp
          ? THREE.MathUtils.clamp(dist * 0.85, 0.38, 1.85)
          : 1.95;
        this.currentSpeed += (desiredSpeed - this.currentSpeed) * Math.min(1, dt * 2.4);

        const step = Math.min(dist, this.currentSpeed * dt);
        cameraPos.x += (dx / dist) * step;
        cameraPos.z += (dz / dist) * step;

        // Subtle natural strolling head-bob
        this.walkPhase += dt * this.currentSpeed * 3.1;
        cameraPos.y = 1.65 + Math.sin(this.walkPhase) * 0.02;

        // Gently turn gaze toward walking direction (very smooth, never abrupt)
        const moveYaw = Math.atan2(-dx, -dz);
        const dyaw = shortestAngleDelta(currentYaw, moveYaw);
        const nextYaw = currentYaw + dyaw * (1 - Math.exp(-2.1 * dt));
        const nextPitch = currentPitch + (0.02 - currentPitch) * (1 - Math.exp(-2.0 * dt));
        return { yaw: nextYaw, pitch: nextPitch };
      }
    }

    // Arrived: gently settle height & slowly pan toward the room's focal artwork with soft breathing sway
    this.dwellTime += dt;
    this.currentSpeed *= Math.exp(-4 * dt);
    cameraPos.y += (1.65 - cameraPos.y) * (1 - Math.exp(-3 * dt));

    const gentleSway = Math.sin(this.dwellTime * 0.35) * 0.08; // ±4.5° calm museum gaze
    const desiredYaw = this.targetLookYaw + gentleSway;
    const dyaw = shortestAngleDelta(currentYaw, desiredYaw);
    const nextYaw = currentYaw + dyaw * (1 - Math.exp(-1.5 * dt));
    const nextPitch = currentPitch + (0.03 - currentPitch) * (1 - Math.exp(-1.6 * dt));
    return { yaw: nextYaw, pitch: nextPitch };
  }
}
