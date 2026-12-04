import { PORTFOLIOS } from "@/lib/portfolio-data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const projects = PORTFOLIOS.map(
    (p) => `- [${p.title}](${SITE_URL}/portfolio/${p.slug}): ${p.summary}`,
  );

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "Personal portfolio of Widi Diky, based in Banyuwangi, East Java. Working professionally since 2022 across frontend, mobile and fullstack development.",
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): Selected work, career timeline and tech stack`,
    "",
    "## Projects",
    "",
    ...projects,
    "",
    "## Profiles",
    "",
    "- [GitHub](https://github.com/widiarchivedev12)",
    "- [LinkedIn](https://www.linkedin.com/in/wididiky/)",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
