-- Add admin column to profiles table
ALTER TABLE profiles ADD COLUMN is_admin BOOLEAN DEFAULT FALSE;

-- Add created_by column to blog_posts to track who created each post
ALTER TABLE blog_posts ADD COLUMN created_by UUID REFERENCES profiles(id);

-- Update existing blog posts to have a default author (you may want to set this to a specific admin user)
-- For now, we'll leave it NULL and handle it in the application

-- Create index for better performance on admin queries
CREATE INDEX idx_profiles_is_admin ON profiles(is_admin);
CREATE INDEX idx_blog_posts_created_by ON blog_posts(created_by);

-- Add RLS policies for admin content management
CREATE POLICY "Admins can manage all blog posts" ON blog_posts
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.is_admin = true
    )
  );

-- Allow admins to view all profiles
CREATE POLICY "Admins can view all profiles" ON profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() 
      AND p.is_admin = true
    )
    OR id = auth.uid()
  );
