import { supabase } from './supabase';

/**
 * Checks if a user has reached their scan limit.
 * Limits: 3 scans per day for free users, unlimited for Pro.
 */
export async function checkUsageLimit(userId: string) {
  const today = new Date().toISOString().split('T')[0];

  try {
    const { data, error } = await supabase
      .from('usage')
      .select('count, is_pro')
      .eq('user_id', userId)
      .eq('date', today)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is 'no rows returned'
      console.error('Error fetching usage:', error);
      return { isLimited: false, remainingScans: 3, isPro: false }; // Fallback
    }

    if (!data) {
      return { isLimited: false, remainingScans: 3, isPro: false };
    }

    const isPro = data.is_pro;
    const count = data.count;

    if (isPro) {
      return { isLimited: false, remainingScans: Infinity, isPro: true };
    }

    const isLimited = count >= 3;
    return {
      isLimited,
      remainingScans: Math.max(0, 3 - count),
      isPro: false
    };
  } catch (err) {
    console.error('Usage check failed:', err);
    return { isLimited: false, remainingScans: 3, isPro: false };
  }
}

/**
 * Records a successful scan for a user.
 * Increments the count for today or creates a new entry.
 */
export async function recordScan(userId: string) {
  const today = new Date().toISOString().split('T')[0];

  try {
    // Attempt to increment the count
    const { data, error } = await supabase.rpc('increment_usage', {
      target_user_id: userId,
      target_date: today
    });

    // If RPC doesn't exist, we'll use a standard upsert
    if (error) {
      const { data: currentData } = await supabase
        .from('usage')
        .select('count, is_pro')
        .eq('user_id', userId)
        .eq('date', today)
        .single();

      const newCount = (currentData?.count || 0) + 1;
      const isPro = currentData?.is_pro || false;

      await supabase
        .from('usage')
        .upsert({
          user_id: userId,
          date: today,
          count: newCount,
          is_pro: isPro,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,date' });
    }

    console.log(`Recorded scan for user: ${userId}`);
  } catch (err) {
    console.error('Failed to record scan:', err);
  }
}
