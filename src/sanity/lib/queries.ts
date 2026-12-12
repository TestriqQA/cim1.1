import { defineQuery } from "next-sanity";

export const settingsQuery = defineQuery(`*[_type == "settings"][0]`);

// A post's effective date. `publishedAt` is set by editors and can be empty;
// null sorts first in GROQ but reads as 1970 in the browser, so fall back to
// when the document was created.
const postDate = /* groq */ `coalesce(publishedAt, _createdAt)`;

// Words in the post body, counted here so the list views can show a reading
// time without fetching every article's text. Paragraphs, then button labels,
// then table cells. pt::text joins paragraphs with line breaks, not spaces, so
// each break glues two words together; the block count adds those back.
const postWordCount = /* groq */ `
  coalesce(count(string::split(pt::text(content), " ")[@ != ""]) + count(content[_type == "block" && pt::text(@) != ""]) - 1, 0)
  + coalesce(count(string::split(array::join(content[defined(text)].text, " "), " ")[@ != ""]), 0)
  + coalesce(count(string::split(array::join(content[defined(rows)].rows[].cells[], " "), " ")[@ != ""]), 0)
`;

const postFields = /* groq */ `
  _id,
  "status": select(_originalId in path("drafts.**") => "draft", "published"),
  "title": coalesce(title, "Untitled"),
  "slug": slug.current,
  excerpt,
  mainImage,
  "author": author->{name, image, slug, bio, title, email, social, seo},
  "category": category->{_id, name, slug, color},
  "publishedAt": ${postDate},
  _updatedAt,
  readTime,
  "wordCount": ${postWordCount},
  featured,
  tags,
  seo,
  schema
`;

export const heroQuery = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(${postDate} desc, _updatedAt desc) [0] {
    content,
    ${postFields}
  }
`);

export const moreStoriesQuery = defineQuery(`
  *[_type == "post" && _id != $skip && defined(slug.current)] | order(${postDate} desc, _updatedAt desc) [0...$limit] {
    ${postFields}
  }
`);

export const allPostsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(${postDate} desc, _updatedAt desc) {
    ${postFields}
  }
`);

export const postQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug] [0] {
    content[]{
      ...,
      _type == "image" => {
        ...,
        asset->
      }
    },
    ${postFields},
    markdownContent,
    seo
  }
`);

/**
 * Related posts for a post detail page, in order of relatedness:
 *   1. same category, 2. shares at least one tag, 3. anything recent.
 * Each tier excludes the current post and the tiers above it, then the results
 * are concatenated and trimmed by the caller, so a post in a thin category
 * still fills three slots instead of showing nothing. (T11)
 */
export const relatedPostsQuery = defineQuery(`
  {
    "sameCategory": *[_type == "post" && _id != $skip && defined(slug.current)
        && defined($categoryId) && category._ref == $categoryId]
      | order(${postDate} desc) [0...$limit] { ${postFields} },
    "sharedTags": *[_type == "post" && _id != $skip && defined(slug.current)
        && !(defined($categoryId) && category._ref == $categoryId)
        && count((tags[])[@ in $tags]) > 0]
      | order(${postDate} desc) [0...$limit] { ${postFields} },
    "recent": *[_type == "post" && _id != $skip && defined(slug.current)]
      | order(${postDate} desc) [0...$limit] { ${postFields} }
  }
`);

export const categoriesQuery = defineQuery(`
  *[_type == "category"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    longDescription,
    icon,
    color,
    relatedTopics,
    featuredTags
  }
`);

export const categoryQuery = defineQuery(`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    longDescription,
    icon,
    color,
    relatedTopics,
    featuredTags,
    seo
  }
`);

export const categoryPostsQuery = defineQuery(`
  *[_type == "post" && category->slug.current == $slug] | order(${postDate} desc) {
    ${postFields}
  }
`);

export const authorsQuery = defineQuery(`
  *[_type == "author"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    image,
    bio,
    title,
    social,
    postsCount
  }
`);

export const authorQuery = defineQuery(`
  *[_type == "author" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    image,
    bio,
    title,
    social,
    postsCount,
    email,
    seo
  }
`);


export const authorPostsQuery = defineQuery(`
  *[_type == "post" && author->slug.current == $slug] | order(${postDate} desc) {
    ${postFields}
  }
`);

export const categoriesWithPostCountQuery = defineQuery(`
  *[_type == "category"] | order(name asc) {
    name,
    "slug": slug.current,
    "count": count(*[_type == "post" && references(^._id)])
  }
`);

export const jobsQuery = defineQuery(`
  *[_type == "job"] | order(publishedAt desc) {
    _id,
    title,
    department,
    location,
    type,
    description,
    requirements
  }
`);
