export type Post = {
  id: number;
  slug: string;
  title: string;
  content: string;
};

export const posts: Post[] = [
  { id: 1, slug: "my-first-post", title: "My First Post", content: "Hello world!" },
  { id: 2, slug: "my-second-post", title: "My Second Post", content: "Good morning everyone!" },
  { id: 3, slug: "my-third-post", title: "My Third Post", content: "Here I'll tell you about React basics." }
];
