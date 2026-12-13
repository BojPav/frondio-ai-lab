
import { analyzeProject } from "./modules/project-analyzer/analyzer.js";

const projectDescription = `
Build a task management application for small software development teams.

Users should be able to create projects, invite team members,
create and assign tasks, set deadlines, and track project progress.

The application should have authentication, role-based access,
a dashboard, and email notifications.
`;

async function main() {
  console.log("Analyzing project...\n");

  const analysis = await analyzeProject(projectDescription);

  console.log(JSON.stringify(analysis, null, 2));
}

main().catch((error: unknown) => {
  console.error("Application error:", error);
  process.exitCode = 1;
});
