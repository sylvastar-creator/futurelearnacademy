export function getBadges(student: any) {
  const badges: string[] = [];

  if ((student.xp || 0) >= 100)
    badges.push("⭐ Beginner");

  if ((student.xp || 0) >= 500)
    badges.push("🥈 Intermediate");

  if ((student.xp || 0) >= 1000)
    badges.push("🥇 Advanced");

  if ((student.level || 1) >= 20)
    badges.push("🏆 Master Learner");

  if ((student.streak || 0) >= 7)
    badges.push("🔥 7 Day Streak");

  if ((student.streak || 0) >= 30)
    badges.push("🚀 30 Day Streak");

  return badges;
}