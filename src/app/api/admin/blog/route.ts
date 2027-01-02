import { NextResponse } from 'next/server';
import { deleteBlogPost, getAdminBlogPosts, saveBlogPost } from '@/lib/blog';
import type { BlogPostItem } from '@/lib/store';

// Only administrators reach this route: src/proxy.ts checks every /api/admin request.
const validSlug = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const failure = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

export async function GET() {
  try {
    return NextResponse.json(await getAdminBlogPosts());
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return failure('Failed to fetch blog posts', 500);
  }
}

export async function POST(request: Request) {
  try {
    const post: BlogPostItem = await request.json();
    if (!post.slug || !post.title) return failure('Title and slug are required', 400);
    if (!validSlug.test(post.slug)) return failure('The slug can use only small letters, numbers and single hyphens', 400);

    return NextResponse.json({ success: true, post: await saveBlogPost(post) });
  } catch (error) {
    console.error('Error saving blog post:', error);
    return failure('The article was not saved. Please try again.', 500);
  }
}

export async function PUT(request: Request) {
  return POST(request);
}

export async function DELETE(request: Request) {
  try {
    const { slug } = await request.json();
    if (!slug) return failure('Slug is required', 400);

    await deleteBlogPost(slug);
    return NextResponse.json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return failure('The article was not deleted. Please try again.', 500);
  }
}
