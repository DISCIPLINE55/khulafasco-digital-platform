// Service: PrayerTimes — static prayer times (real API integration in Phase 2)
export interface PrayerTime {
  name: string;
  time: string;
}

// Default static prayer times for Ekumfi Twa, Ghana
// Phase 2: replace with Aladhan API keyed to school coordinates (-1.073, 5.083)
const DEFAULT_TIMES: PrayerTime[] = [
  { name: 'Fajr',    time: '5:12 AM' },
  { name: 'Dhuhr',   time: '12:32 PM' },
  { name: 'Asr',     time: '3:55 PM' },
  { name: 'Maghrib', time: '6:21 PM' },
  { name: 'Isha',    time: '7:38 PM' },
];

const PrayerTimeService = {
  getPrayerTimes(): PrayerTime[] {
    return DEFAULT_TIMES;
  },

  getCurrentPrayer(): PrayerTime | null {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const current = hours * 60 + minutes;

    const parse = (t: string): number => {
      const [hm, period] = t.split(' ');
      const [h, m] = hm.split(':').map(Number);
      return ((h % 12) + (period === 'PM' ? 12 : 0)) * 60 + m;
    };

    const times = DEFAULT_TIMES.map(p => ({ ...p, mins: parse(p.time) }));
    // Return the most recent prayer that has already passed
    const passed = times.filter(p => p.mins <= current);
    return passed.length > 0 ? passed[passed.length - 1] : times[times.length - 1];
  },
};

export default PrayerTimeService;
