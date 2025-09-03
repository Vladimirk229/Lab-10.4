import { useParams } from "react-router-dom";
import { posts } from "../lib/posts";

export default function BlogPost() {
    const { slug } = useParams<{ slug: string }>();
    const post = posts.find(p => p.slug === slug);

    if (!post) return <p>Post not found</p>;

    return (
        <article>
            <h1>{post.title}</h1>
            <p>{post.content}</p>
        </article>
    );
}
