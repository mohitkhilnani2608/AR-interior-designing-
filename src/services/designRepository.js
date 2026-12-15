import { INSPIRATIONS } from '../data/inspirations';
import { createInstanceId } from '../utils/spatialValidation';

const STORAGE_KEYS = {
  DESIGNS: 'designlens.v1.designs',
  SAVED_INSPIRATIONS: 'designlens.v1.savedInspirations',
  USER: 'designlens.v1.user',
  INITIALIZED: 'designlens.v1.seeded',
};

const LEGACY_STORAGE_KEYS = {
  DESIGNS: 'archspace.v1.designs',
  SAVED_INSPIRATIONS: 'archspace.v1.savedInspirations',
  USER: 'archspace.v1.user',
  INITIALIZED: 'archspace.v1.seeded',
};

function buildProjectFromInspiration(insp, nameOverride, daysAgo = 0) {
  const updated = new Date(Date.now() - daysAgo * 86400000).toISOString();
  const tpl = insp.roomTemplate;
  return {
    id: `proj_${insp.id}_${daysAgo}`,
    schemaVersion: 1,
    name: nameOverride || insp.title,
    roomType: tpl.roomType,
    thumbnail: insp.image,
    updatedAt: updated,
    room: {
      width: tpl.width,
      depth: tpl.depth,
      height: tpl.height,
      wallColor: tpl.wallColor,
      floorFinishId: tpl.floorFinishId,
      showWindow: true,
      windowWall: 'back',
      showGrid: true,
    },
    items: tpl.items.map((item) => ({
      ...item,
      instanceId: createInstanceId(),
    })),
  };
}

function ensureSeeded() {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem(STORAGE_KEYS.INITIALIZED)) return;

  // Migrate existing data from archspace.v1.* if present
  if (localStorage.getItem(LEGACY_STORAGE_KEYS.INITIALIZED)) {
    const legacyDesigns = localStorage.getItem(LEGACY_STORAGE_KEYS.DESIGNS);
    const legacySaved = localStorage.getItem(LEGACY_STORAGE_KEYS.SAVED_INSPIRATIONS);
    const legacyUser = localStorage.getItem(LEGACY_STORAGE_KEYS.USER);
    if (legacyDesigns) localStorage.setItem(STORAGE_KEYS.DESIGNS, legacyDesigns);
    if (legacySaved) localStorage.setItem(STORAGE_KEYS.SAVED_INSPIRATIONS, legacySaved);
    if (legacyUser) localStorage.setItem(STORAGE_KEYS.USER, legacyUser);
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, '1');
    return;
  }

  const starterProjects = [
    buildProjectFromInspiration(INSPIRATIONS[0], 'Lakeview Living Residence', 1),
    buildProjectFromInspiration(INSPIRATIONS[1], 'Primary Suite Concept', 4),
    buildProjectFromInspiration(INSPIRATIONS[3], 'Walnut Dining Study', 7),
  ];

  localStorage.setItem(STORAGE_KEYS.DESIGNS, JSON.stringify(starterProjects));
  localStorage.setItem(
    STORAGE_KEYS.SAVED_INSPIRATIONS,
    JSON.stringify([INSPIRATIONS[0].id, INSPIRATIONS[4].id])
  );
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, '1');
}

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Persistence Repository abstraction (localStorage-backed in v1,
 * structured for drop-in replacement by REST/GraphQL + Cloud Storage).
 */
export const designRepository = {
  listDesigns() {
    ensureSeeded();
    const list = safeParse(localStorage.getItem(STORAGE_KEYS.DESIGNS), []);
    return [...list].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  },

  getDesign(id) {
    return this.listDesigns().find((d) => d.id === id) || null;
  },

  saveDesign(project) {
    ensureSeeded();
    const designs = this.listDesigns();
    const now = new Date().toISOString();
    const normalized = {
      ...project,
      schemaVersion: 1,
      id: project.id || `proj_${Date.now().toString(36)}`,
      updatedAt: now,
    };

    const idx = designs.findIndex((d) => d.id === normalized.id);
    if (idx >= 0) {
      designs[idx] = normalized;
    } else {
      designs.unshift(normalized);
    }

    localStorage.setItem(STORAGE_KEYS.DESIGNS, JSON.stringify(designs));
    return normalized;
  },

  deleteDesign(id) {
    ensureSeeded();
    const next = this.listDesigns().filter((d) => d.id !== id);
    localStorage.setItem(STORAGE_KEYS.DESIGNS, JSON.stringify(next));
    return next;
  },

  createBlankDesign({ name = 'Untitled Room Study', roomType = 'Modern Living Room', width = 5.2, depth = 4.2 } = {}) {
    return {
      id: `proj_${Date.now().toString(36)}`,
      schemaVersion: 1,
      name,
      roomType,
      thumbnail: '/assets/img/photo-f62125506-960.jpg',
      updatedAt: new Date().toISOString(),
      room: {
        width,
        depth,
        height: 2.85,
        wallColor: '#F3EFE6',
        floorFinishId: 'nordic-oak',
        showWindow: true,
        windowWall: 'back',
        showGrid: true,
      },
      items: [],
    };
  },

  createFromInspiration(inspiration) {
    return buildProjectFromInspiration(inspiration, `${inspiration.title}`, 0);
  },

  getSavedInspirationIds() {
    ensureSeeded();
    return safeParse(localStorage.getItem(STORAGE_KEYS.SAVED_INSPIRATIONS), []);
  },

  toggleSavedInspiration(inspirationId) {
    const current = this.getSavedInspirationIds();
    const exists = current.includes(inspirationId);
    const next = exists
      ? current.filter((id) => id !== inspirationId)
      : [inspirationId, ...current];
    localStorage.setItem(STORAGE_KEYS.SAVED_INSPIRATIONS, JSON.stringify(next));
    return { next, saved: !exists };
  },

  getUser() {
    return safeParse(localStorage.getItem(STORAGE_KEYS.USER), null);
  },

  signIn({ name, email, role = 'Homeowner' }) {
    const user = {
      id: `usr_${Date.now().toString(36)}`,
      name: name.trim(),
      email: email.trim(),
      role,
      signedInAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  signOut() {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },
};
