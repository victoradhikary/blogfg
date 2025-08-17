-- Remove problematic RLS policies that cause circular references
DROP POLICY IF EXISTS "Admins can manage all blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- Create non-recursive policies for blog posts
CREATE POLICY "Public can read published blog posts" ON blog_posts
  FOR SELECT USING (published = true);

CREATE POLICY "Authenticated users can read all blog posts" ON blog_posts
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can manage their own blog posts" ON blog_posts
  FOR ALL USING (created_by = auth.uid());

-- Create simple policies for profiles without circular references
CREATE POLICY "Public can read profiles" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (id = auth.uid());

-- Add policy for blog post creation
CREATE POLICY "Authenticated users can create blog posts" ON blog_posts
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
