import teamMembers from "../lib/teamMembers";
import TeamCard from "./teamCard";

export default function MeetTheTeam() {
  return (
    <section className="py-16 px-4 md:px-20 bg-mildGreen" id="team">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
          Meet the Team
        </h2>
        <p className="text-dark/80 text-lg md:text-xl max-w-3xl mx-auto">
          The people behind G-Agric — innovators, problem-solvers, and your partners in digital farming.
        </p>
      </div>

      <div className="grid gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member, idx) => (
          <TeamCard
            key={idx}
            name={member.name}
            program={member.program}
            college={member.college}
             email={member.email}
            role={member.role}
           
            imageSrc={member.imageSrc}
          />
        ))}
      </div>
    </section>
  );
}