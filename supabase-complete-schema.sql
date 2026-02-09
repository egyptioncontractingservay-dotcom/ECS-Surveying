-- ============================================
-- ECS Website - Supabase Database Schema
-- ============================================

-- Drop existing tables if they exist
DROP TABLE IF EXISTS course_enrollments CASCADE;
DROP TABLE IF EXISTS contact_messages CASCADE;

-- ============================================
-- Table: course_enrollments
-- Stores student course enrollment information
-- ============================================

CREATE TABLE course_enrollments (
    id BIGSERIAL PRIMARY KEY,
    course_name TEXT NOT NULL,
    student_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    student_phone TEXT NOT NULL,
    student_age INTEGER,
    student_notes TEXT,
    enrollment_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes for better query performance
CREATE INDEX idx_course_enrollments_email ON course_enrollments(student_email);
CREATE INDEX idx_course_enrollments_course ON course_enrollments(course_name);
CREATE INDEX idx_course_enrollments_status ON course_enrollments(status);
CREATE INDEX idx_course_enrollments_date ON course_enrollments(enrollment_date DESC);

-- Add comments
COMMENT ON TABLE course_enrollments IS 'Stores student course enrollment information';
COMMENT ON COLUMN course_enrollments.course_name IS 'Name of the course';
COMMENT ON COLUMN course_enrollments.student_name IS 'Full name of the student';
COMMENT ON COLUMN course_enrollments.student_email IS 'Student email address';
COMMENT ON COLUMN course_enrollments.student_phone IS 'Student phone number (Egyptian format)';
COMMENT ON COLUMN course_enrollments.student_age IS 'Student age (optional)';
COMMENT ON COLUMN course_enrollments.student_notes IS 'Additional notes or questions from student';
COMMENT ON COLUMN course_enrollments.status IS 'Enrollment status: pending, confirmed, cancelled, or completed';

-- ============================================
-- Table: contact_messages
-- Stores contact form submissions
-- ============================================

CREATE TABLE contact_messages (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_date ON contact_messages(created_at DESC);
CREATE INDEX idx_contact_messages_read ON contact_messages(is_read);

-- Add comments
COMMENT ON TABLE contact_messages IS 'Stores contact form submissions from website';
COMMENT ON COLUMN contact_messages.is_read IS 'Whether the message has been read by admin';

-- ============================================
-- Row Level Security (RLS) Policies
-- IMPORTANT: These policies allow public access for enrollments
-- ============================================

-- Enable RLS
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Policy: Allow ANYONE to insert enrollments (public submissions)
-- This is the most important policy - it allows the website to work!
CREATE POLICY "Allow all inserts on course_enrollments" 
ON course_enrollments
FOR INSERT
TO anon, public, authenticated
WITH CHECK (true);

-- Policy: Allow ANYONE to insert contact messages (public submissions)
CREATE POLICY "Allow all inserts on contact_messages" 
ON contact_messages
FOR INSERT
TO anon, public, authenticated
WITH CHECK (true);

-- Policy: Allow authenticated users to read enrollments (admin access)
CREATE POLICY "Allow authenticated reads on enrollments" 
ON course_enrollments
FOR SELECT
TO authenticated
USING (true);

-- Policy: Allow authenticated users to update enrollments (admin access)
CREATE POLICY "Allow authenticated updates on enrollments" 
ON course_enrollments
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Policy: Allow authenticated users to read messages (admin access)
CREATE POLICY "Allow authenticated reads on messages" 
ON contact_messages
FOR SELECT
TO authenticated
USING (true);

-- Policy: Allow authenticated users to update messages (mark as read)
CREATE POLICY "Allow authenticated updates on messages" 
ON contact_messages
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- ============================================
-- Triggers for updated_at columns
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for course_enrollments
CREATE TRIGGER update_course_enrollments_updated_at
BEFORE UPDATE ON course_enrollments
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Trigger for contact_messages
CREATE TRIGGER update_contact_messages_updated_at
BEFORE UPDATE ON contact_messages
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- Sample Data (Optional - for testing)
-- ============================================

-- Insert sample enrollment (comment out in production)
/*
INSERT INTO course_enrollments (course_name, student_name, student_email, student_phone, student_age, student_notes, status)
VALUES 
    ('Civil 3D', 'أحمد محمد', 'ahmed@example.com', '01012345678', 25, 'أرغب في البدء بأقرب وقت', 'pending'),
    ('AutoCAD', 'فاطمة علي', 'fatma@example.com', '01112345678', 23, NULL, 'confirmed');
*/

-- Insert sample contact message (comment out in production)
/*
INSERT INTO contact_messages (name, email, phone, subject, message)
VALUES 
    ('محمد أحمد', 'mohamed@example.com', '01212345678', 'استفسار عن الخدمات', 'أريد معرفة المزيد عن خدمات المساحة');
*/

-- ============================================
-- Verification Queries
-- ============================================

-- Check tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- Check RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename IN ('course_enrollments', 'contact_messages')
ORDER BY tablename, policyname;

-- Check indexes
SELECT tablename, indexname, indexdef
FROM pg_indexes
WHERE tablename IN ('course_enrollments', 'contact_messages')
ORDER BY tablename, indexname;

-- ============================================
-- Useful Admin Queries
-- ============================================

-- Get all pending enrollments
-- SELECT * FROM course_enrollments WHERE status = 'pending' ORDER BY created_at DESC;

-- Get unread contact messages
-- SELECT * FROM contact_messages WHERE is_read = FALSE ORDER BY created_at DESC;

-- Get enrollment statistics by course
-- SELECT course_name, COUNT(*) as total_enrollments, 
--        COUNT(*) FILTER (WHERE status = 'confirmed') as confirmed
-- FROM course_enrollments 
-- GROUP BY course_name 
-- ORDER BY total_enrollments DESC;

-- Get recent enrollments (last 7 days)
-- SELECT * FROM course_enrollments 
-- WHERE enrollment_date >= NOW() - INTERVAL '7 days' 
-- ORDER BY enrollment_date DESC;

COMMIT;

-- ============================================
-- Setup Complete!
-- ============================================
-- Run this SQL in your Supabase SQL Editor
-- Make sure to verify the policies are working correctly
-- ============================================
