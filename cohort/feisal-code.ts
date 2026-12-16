interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}


const me: CohortMember = {
  name: "Feisal",
  location: "Garissa, Kenya",
  goals: [
    "Master full-stack JavaScript and TypeScript",
    "Build production-ready MERN applications",
    "Collaborate effectively using Git and GitHub"
  ],
  githubUrl: "https://github.com/feisal-code"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my main goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(me));
