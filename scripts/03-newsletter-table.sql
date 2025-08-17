-- Create newsletter subscriptions table
CREATE TABLE IF NOT EXISTS public.newsletter_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster email lookups
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON public.newsletter_subscriptions(email);

-- Enable RLS (Row Level Security)
ALTER TABLE public.newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts (for new subscriptions)
CREATE POLICY "Allow newsletter subscription inserts" ON public.newsletter_subscriptions
  FOR INSERT WITH CHECK (true);

-- Create policy to allow reads for authenticated users (optional, for admin purposes)
CREATE POLICY "Allow newsletter subscription reads for authenticated users" ON public.newsletter_subscriptions
  FOR SELECT USING (auth.role() = 'authenticated');
