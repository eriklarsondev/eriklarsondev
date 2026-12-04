// what the readme images show

// stat row, in the site's order
export const STATS = [
  { label: "experience", lines: ["13 years"] },
  { label: "currently", lines: ["Lead engineer", "at VERA"] },
  { label: "focus", lines: ["Product engineering", "& cloud infrastructure"] },
  { label: "based in", lines: ["Orlando, Florida"] },
];

// stack marks from simple icons (cc0). aws, azure and c# come from devicon (mit)
// since simple icons dropped them. both are pinned so rebuilds match
const simpleIcon = (slug) =>
  `https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/${slug}.svg`;
const devicon = (path) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${path}.svg`;

export const STACK = [
  { title: "TypeScript", url: simpleIcon("typescript") },
  { title: "React", url: simpleIcon("react") },
  { title: "Next.js", url: simpleIcon("nextdotjs") },
  { title: "Vue", url: simpleIcon("vuedotjs") },
  { title: "Nuxt", url: simpleIcon("nuxt") },
  { title: "Tailwind CSS", url: simpleIcon("tailwindcss") },
  { title: "Node.js", url: simpleIcon("nodedotjs") },
  { title: "Express", url: simpleIcon("express") },
  { title: "NestJS", url: simpleIcon("nestjs") },
  { title: "Python", url: simpleIcon("python") },
  { title: "FastAPI", url: simpleIcon("fastapi") },
  { title: "PHP", url: simpleIcon("php") },
  { title: "WordPress", url: simpleIcon("wordpress") },
  { title: "PostgreSQL", url: simpleIcon("postgresql") },
  { title: "MongoDB", url: simpleIcon("mongodb") },
  { title: "Redis", url: simpleIcon("redis") },
  {
    title: "AWS",
    url: devicon("amazonwebservices/amazonwebservices-plain-wordmark"),
  },
  { title: "Azure", url: devicon("azure/azure-plain") },
  { title: "Terraform", url: simpleIcon("terraform") },
  { title: "Docker", url: simpleIcon("docker") },
  { title: "GitHub Actions", url: simpleIcon("githubactions") },
  { title: "C#", url: devicon("csharp/csharp-plain") },
  { title: ".NET", url: simpleIcon("dotnet") },
  { title: "Unity", url: simpleIcon("unity") },
];

export const SITE_BUTTON = { slug: "website", label: "eriklarson.dev" };

// social button marks, from simple icons (cc0)
export const ICON_BUTTONS = [
  {
    slug: "x",
    title: "X",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    slug: "linkedin",
    title: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    slug: "medium",
    title: "Medium",
    path: "M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z",
  },
];
