The main application component is App which sets up all the routing logic using, determines which page is shown at which URL, and wraps everything in the Navbar component. It also includes protected routing for the /admin page using RequireAuth.
The other components are:
1. Navbar, the top navigation bar that appears on every page
2. BlogIndex, displays a list of blog post titles. Each one links to a corresponding blog post page.
3. BlogPost, renders the full content of a specific blog post, based on the "slug" from the URL.
4. Login, contains a simple login button that authenticates the user and navigates to /admin.
5. AuthProvider, wraps the app and provides authentication state and functions to child components.

Also this program contains React hooks, styles and mock data for the blog posts.
