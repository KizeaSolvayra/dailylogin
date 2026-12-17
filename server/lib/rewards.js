export const TOTAL_DAYS = 11;
export const REWARD_DAYS = [3, 7, 11];

const DEFAULT_REWARD_META = {
  3: {
    title: 'Bekal Pejuang — Hari 3',
    description: 'Paket item awal di dalam game',
  },
  7: {
    title: 'Lencana Merah Putih — Hari 7',
    description: 'Aksesori spesial bertema kemerdekaan',
  },
  11: {
    title: 'Panji Kemerdekaan — Hari 11',
    description: 'Hadiah puncak penyelesaian 11 hari',
  },
};

/**
 * Format reward list for a user.
 * Never includes `code` unless `completedDays >= day` and reward is active.
 */
export function formatRewardsForUser(rewardDocs, completedDays) {
  const byDay = new Map();
  for (const doc of rewardDocs || []) {
    if (doc && doc.active !== false) {
      byDay.set(doc.day, doc);
    }
  }

  return REWARD_DAYS.map((day) => {
    const doc = byDay.get(day);
    const meta = DEFAULT_REWARD_META[day];
    const unlocked = Boolean(doc && completedDays >= day);

    const item = {
      day,
      title: doc?.title || meta.title,
      description: doc?.description || meta.description,
      unlocked,
    };

    if (unlocked) {
      item.code = doc.code;
    }

    return item;
  });
}
