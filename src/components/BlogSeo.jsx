import { blogMetadata } from "../seo/blog-seo.js";
import PageSeo from "./PageSeo.jsx";

export default function BlogSeo({ post, posts }) {
  return <PageSeo metadata={blogMetadata(post, posts)} />;
}
