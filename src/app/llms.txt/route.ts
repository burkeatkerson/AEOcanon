import { isPlaceholder } from "@/lib/research/state-of-aeo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import {
  getAllArticles,
  getAllCourses,
  getAllVerticals,
  getAllPlaybooks,
  getAllPillars,
  getAllGlossary,
  getUsedTopics,
} from "@/lib/content";
import { topicLabel, topicDescription } from "@/lib/taxonomy";

// Built entirely from build-time content — prerender as a static file.
export const dynamic = "force-static";

/**
 * /llms.txt — an llms.txt-format guide for AI crawlers (https://llmstxt.org).
 * As an AEO vendor, publishing this is on-brand: it points answer engines
 * straight at our best, most citable content. Built from the content layer.
 */
export function GET() {
  const articles = getAllArticles();
  const verticals = getAllVerticals();
  const topics = getUsedTopics();
  const playbooks = getAllPlaybooks();
  const courses = getAllCourses();
  const pillars = getAllPillars();
  const glossary = getAllGlossary();

  const lines: string[] = [];
  lines.push(`# ${siteConfig.name}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");
  lines.push(
    "All content is answer-first and structured for extraction. Articles are the single source of truth; courses (learning paths) and industry libraries are curated views over them.",
  );
  lines.push("");

  lines.push("## The AEO Canon (framework pillars)");
  lines.push("");
  lines.push(
    `- [The AEO Canon](${absoluteUrl("/learn/aeo-canon")}): The eight-pillar framework for being cited by AI answer engines, organized in three layers (Foundation, Reputation, Momentum).`,
  );
  for (const pillar of pillars) {
    lines.push(
      `- [${pillar.title}](${absoluteUrl(pillar.url)}): ${pillar.summary}`,
    );
  }
  lines.push("");

  lines.push("## AEO School (articles)");
  lines.push("");
  for (const article of articles) {
    lines.push(
      `- [${article.title}](${absoluteUrl(article.url)}): ${article.summary}`,
    );
  }
  lines.push("");

  lines.push("## Topics");
  lines.push("");
  for (const topic of topics) {
    lines.push(
      `- [${topicLabel(topic.slug)}](${absoluteUrl(`/topics/${topic.slug}`)}): ${topicDescription(topic.slug)}`,
    );
  }
  lines.push("");

  lines.push("## Courses");
  lines.push("");
  for (const course of courses) {
    lines.push(
      `- [${course.title}](${absoluteUrl(`/courses/${course.slug}`)}): ${course.summary}`,
    );
  }
  lines.push("");

  lines.push("## Off-site & authority playbooks");
  lines.push("");
  for (const playbook of playbooks) {
    lines.push(
      `- [${playbook.title}](${absoluteUrl(playbook.url)}): ${playbook.summary}`,
    );
  }
  lines.push("");

  lines.push("## Industries");
  lines.push("");
  for (const vertical of verticals) {
    lines.push(
      `- [${vertical.title}](${absoluteUrl(vertical.url)}): ${vertical.summary}`,
    );
  }
  lines.push("");

  lines.push("## Glossary (AEO encyclopedia)");
  lines.push("");
  lines.push(
    `- [The AEO Glossary](${absoluteUrl("/glossary")}): A searchable, answer-first encyclopedia of answer-engine optimization terms.`,
  );
  for (const term of glossary) {
    lines.push(
      `- [${term.term}](${absoluteUrl(term.url)}): ${term.definition}`,
    );
  }
  lines.push("");

  // Listed only once the survey has real results (not placeholders).
  if (!isPlaceholder()) {
    lines.push("## Original research");
    lines.push("");
    lines.push(
      `- [The State of AEO 2026](${absoluteUrl("/state-of-aeo-2026")}): Original survey of how marketing teams measure, budget for, and win visibility in AI answer engines. Free to cite (CC BY 4.0).`,
    );
    lines.push("");
  }

  lines.push("## More");
  lines.push("");
  lines.push(`- [Sitemap](${absoluteUrl("/sitemap.xml")})`);
  lines.push(`- [RSS feed](${absoluteUrl("/feed.xml")})`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
