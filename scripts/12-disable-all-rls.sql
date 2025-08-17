-- Disable RLS on all public content tables to prevent infinite recursion
-- This allows public read access without policy evaluation conflicts

-- Disable RLS on blog_posts table
ALTER TABLE blog_posts DISABLE ROW LEVEL SECURITY;

-- Disable RLS on categories table  
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;

-- Disable RLS on tools table
ALTER TABLE tools DISABLE ROW LEVEL SECURITY;

-- Disable RLS on comments table
ALTER TABLE comments DISABLE ROW LEVEL SECURITY;

-- Disable RLS on likes table
ALTER TABLE likes DISABLE ROW LEVEL SECURITY;

-- Keep RLS enabled only on profiles table for user data protection
-- But remove any complex policies that might cause recursion
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- Create simple, non-recursive policies for profiles
CREATE POLICY "Enable read access for authenticated users" ON profiles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Enable update for users based on user_id" ON profiles
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Enable insert for authenticated users only" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = user_id);
