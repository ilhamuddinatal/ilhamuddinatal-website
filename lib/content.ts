// Seed content — only facts confirmed by the owner. Draft/unapproved items
// are never rendered on public pages.
export const profile = {
  name: "Ilhamuddin Atal",
  title: "Web Developer",
  slogan: "Building Ideas Into Reality.",
  email: "ilhamuddinatal@gmail.com",
  whatsappDisplay: "+93 766 448 069",
  whatsappUrl: "https://wa.me/93766448069",
  github: "https://github.com/ilhamuddinatal",
  // LinkedIn intentionally omitted until the owner provides a real URL.
  linkedin: null as string | null,
  university: "Alfalah University",
  faculty: "Computer Science",
  semester: "3rd Semester",
  cvUrl: null as string | null, // set only after a real CV PDF is uploaded
};

export const skills = [
  { id: "java", name: "Java", published: true },
  { id: "cpp", name: "C++", published: true },
];

// UNPUBLISHED — approval pending. Do not render publicly, do not invent
// descriptions, features, technologies, status, or links for these.
export const draftProjects = [
  { slug: "atal-smart-campus", title: "ATAL SMART CAMPUS", status: "draft", approved: false, published: false },
  { slug: "atal-properties", title: "ATAL PROPERTIES", status: "draft", approved: false, published: false },
  { slug: "atal-finance", title: "ATAL FINANCE", status: "draft", approved: false, published: false },
] as const;

export const publishedProjects: never[] = [];
export const certificates: never[] = []; // empty until real uploads
export type BlogPost = {
  slug: string; locale: "en" | "ps"; title: string; excerpt: string;
  body: string; category: string; tags: string[]; publishedAt: string; status: "draft" | "published";
};
export const blogPosts: BlogPost[] = []; // no fake posts; add via admin
export const blogCategories: string[] = [];
export const blogTags: string[] = [];

export const siteUrl = "https://ilhamuddinatal.com";
