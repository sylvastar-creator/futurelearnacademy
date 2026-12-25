export function getBadges(student: any) {

  const badges: string[] = [];

  if ((student.xp || 0) >= 100)
    badges.push("🥉 Bronze Learner");

  if ((student.xp || 0) >= 500)
    badges.push("🥈 Silver Learner");

  if ((student.xp || 0) >= 1000)
    badges.push("🥇 Gold Learner");

  if ((student.level || 1) >= 5)
    badges.push("🚀 Level Master");

  if ((student.streak || 0) >= 7)
    badges.push("🔥 7-Day Streak");

  if ((student.streak || 0) >= 30)
    badges.push("💎 30-Day Streak");

  return badges;

}