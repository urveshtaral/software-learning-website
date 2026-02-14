import matter from "gray-matter";

// Vite glob import — reads markdown files at build time
const modules = import.meta.glob("/markdown/Blog/*.mdx", {
  eager: true,
  as: "raw",
});

export function getPostSlugs() {
  return Object.keys(modules).map((path) =>
    path.split("/").pop().replace(".mdx", "")
  );
}

export function getPostBySlug(slug, fields = []) {
  const file = `/markdown/Blog/${slug}.mdx`;
  const fileContents = modules[file];

  if (!fileContents) return null;

  const { data, content } = matter(fileContents);

  const items = {};

  function processImages(content) {
    return content.replace(
      /!\[.*?\]\((.*?)\)/g,
      '<img src="$1" alt="" />'
    );
  }

  fields.forEach((field) => {
    if (field === "slug") items[field] = slug;

    if (field === "content") {
      items[field] = processImages(content);
    }

    if (field === "metadata") {
      items[field] = {
        ...data,
        coverImage: data.coverImage || null,
      };
    }

    if (data[field] !== undefined) {
      items[field] = data[field];
    }
  });

  return items;
}

export function getAllPosts(fields = []) {
  const slugs = getPostSlugs();

  const posts = slugs
    .map((slug) => getPostBySlug(slug, fields))
    .filter(Boolean)
    .sort((a, b) => (a.date > b.date ? -1 : 1));

  return posts;
}
