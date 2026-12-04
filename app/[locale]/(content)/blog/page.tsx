import { ListBlog } from "@/components/container/listBlog";
import { getAllBlogs } from "./blog.action";

export default async function PageBlog() {
  const blogs = getAllBlogs();
  return (
    <div className="w-full text-foreground">
      <ListBlog blogs={blogs} />
    </div>
  );
}
