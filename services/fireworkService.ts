import { IgnitionResult, FireworkId } from '../types';
import { MAX_DAILY_ATTEMPTS, COOLDOWN_SECONDS } from '../constants';
import { publishFireworkTrigger } from './wsPublisher';

const STORAGE_KEY_COUNT = 'skylighter_count';
const STORAGE_KEY_LAST_TIME = 'skylighter_last_time';

/**
 * Simulates a network request to the big screen server.
 * Includes local rate limiting logic.
 */
export const igniteFirework = async (fireworkId: FireworkId): Promise<IgnitionResult> => {
  return new Promise((resolve) => {
    // Simulate network delay (1-2 seconds)
    const delay = 1000 + Math.random() * 1000;

    setTimeout(() => {
      // 1. Check Usage Limits
      const todayStr = new Date().toDateString();
      const storedCountData = localStorage.getItem(STORAGE_KEY_COUNT);
      let usage = storedCountData ? JSON.parse(storedCountData) : { date: todayStr, count: 0 };

      // Reset if different day
      if (usage.date !== todayStr) {
        usage = { date: todayStr, count: 0 };
      }

      if (usage.count >= MAX_DAILY_ATTEMPTS) {
        resolve({
          success: false,
          message: "本设备今日参与次数已用完，感谢您的观看！",
          remainingCount: 0
        });
        return;
      }

      // 2. Check Cooldown (Anti-spam)
      const lastTimeStr = localStorage.getItem(STORAGE_KEY_LAST_TIME);
      const now = Date.now();
      if (lastTimeStr) {
        const lastTime = parseInt(lastTimeStr, 10);
        const elapsed = (now - lastTime) / 1000;
        if (elapsed < COOLDOWN_SECONDS) {
           resolve({
            success: false,
            message: `操作太频繁，请休息 ${Math.ceil(COOLDOWN_SECONDS - elapsed)} 秒后再试。`,
            remainingCount: MAX_DAILY_ATTEMPTS - usage.count
          });
          return;
        }
      }

      // 3. Success Execution
      usage.count += 1;
      localStorage.setItem(STORAGE_KEY_COUNT, JSON.stringify(usage));
      localStorage.setItem(STORAGE_KEY_LAST_TIME, now.toString());

      console.log(`[Mock Backend] Queued firework: ${fireworkId} at ${new Date().toISOString()}`);

      // Send to shared WebSocket (best-effort, does not affect UI flow)
      try {
        publishFireworkTrigger(fireworkId);
      } catch {
        // ignore
      }

      resolve({
        success: true,
        message: "点亮成功！",
        remainingCount: MAX_DAILY_ATTEMPTS - usage.count
      });

    }, delay);
  });
};

export const getRemainingCount = (): number => {
  const todayStr = new Date().toDateString();
  const storedCountData = localStorage.getItem(STORAGE_KEY_COUNT);
  if (!storedCountData) return MAX_DAILY_ATTEMPTS;
  
  const usage = JSON.parse(storedCountData);
  if (usage.date !== todayStr) return MAX_DAILY_ATTEMPTS;
  
  return Math.max(0, MAX_DAILY_ATTEMPTS - usage.count);
};
