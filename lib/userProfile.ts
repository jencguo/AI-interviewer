export const USER_PROFILE = {
  name: "Stanford GSB MBA Student",
  year: "2nd year MBA",
  school: "Stanford Graduate School of Business",
  targetRoles: "Product Strategy",
  experience: [
    { company: "Google", type: "Big Tech" },
    { company: "Robinhood", type: "Fintech" },
    { company: "Afresh", type: "Series B climate tech AI startup" },
    { company: "Bain", type: "Management Consulting" },
  ],
} as const;

export function getUserProfilePrompt(): string {
  const expList = USER_PROFILE.experience
    .map((e) => `- ${e.company} (${e.type})`)
    .join("\n");
  return `The candidate is a ${USER_PROFILE.year} student at ${USER_PROFILE.school}, targeting ${USER_PROFILE.targetRoles} roles. Their professional experience includes:\n${expList}`;
}
