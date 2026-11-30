import { team, type TeamMember } from "@/lib/content";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
}

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <li className="border-t border-foreground pt-6">
      <div className="aspect-[4/5] overflow-hidden bg-muted">
        {member.photo ? (
          <img src={member.photo} alt={member.name} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div aria-hidden className="flex h-full w-full items-center justify-center font-display text-6xl font-black text-primary">{initials(member.name)}</div>
        )}
      </div>
      <h3 className="mt-5 text-3xl">{member.name}</h3>
      <p className="eyebrow mt-2 text-primary">{member.role}</p>
      {member.bio && <p className="mt-3 text-muted-foreground">{member.bio}</p>}
            {member.email && (
        <a
          href={`mailto:${member.email}`}
          className="mt-3 inline-block text-sm underline underline-offset-4 transition-colors hover:text-primary"
        >
          {member.email}
        </a>
      )}

    </li>
  );
}

export function TeamGrid({ members = team }: { members?: TeamMember[] }) {
  if (members.length === 0) return null;
  return (
    <ul className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((m, i) => <TeamCard key={`${m.name}-${i}`} member={m} />)}
    </ul>
  );
}
