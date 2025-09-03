import { Link } from "react-router-dom";
import { posts } from "../lib/posts";

export default function BlogIndex() {
    return (
        <section>
            <h1>Blog</h1>
            <ul>
                {posts.map(p => (
                    <li key={p.id}>
                        <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
