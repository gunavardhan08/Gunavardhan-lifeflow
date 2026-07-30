export function getTimeBasedGreeting(date: Date = new Date()): string {
  const hour = date.getHours();

  if (hour >= 4 && hour < 12) {
    return 'Good Morning';
  } else if (hour >= 12 && hour < 16) {
    return 'Good Afternoon';
  } else if (hour >= 16 && hour < 20) {
    return 'Good Evening';
  } else if (hour >= 20 && hour < 23) {
    return "How's your day";
  } else {
    // 23:00 (11 PM) to 03:59 AM
    return 'Good Night';
  }
}

export function getTimeOfDayCategory(date: Date = new Date()): 'morning' | 'afternoon' | 'evening' | 'night' {
  const hour = date.getHours();
  if (hour >= 4 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 16) return 'afternoon';
  if (hour >= 16 && hour < 20) return 'evening';
  return 'night';
}
