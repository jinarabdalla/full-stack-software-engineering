interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const jinar: CohortMember = {
  name: "Jinar Abdalla Tilian",
  location: "Kakuma, Kenya",
  goals: [
    "become a skilled software engineer",
    "improve my programming skills",
    "build technology that helps my community",
  ],
  githubUrl: "https://github.com/jinarabdalla",
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(jinar));
