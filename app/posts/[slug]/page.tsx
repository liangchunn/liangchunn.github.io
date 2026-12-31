import { allPosts } from "content-collections";
import Article from "components/Article";

export const generateStaticParams = async () =>
  allPosts.map((post) => ({ slug: post.slug }));

export const generateMetadata = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const post = allPosts.find((post) => post.slug === params.slug);
  if (!post) {
    throw new Error("invalid slug");
  }
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/posts/${post.slug}` },
  };
};

const PostLayout = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const post = allPosts.find((post) => post.slug === params.slug);
  if (!post) {
    throw new Error("invalid slug");
  }

  return <Article post={post} />;
};

export default PostLayout;
