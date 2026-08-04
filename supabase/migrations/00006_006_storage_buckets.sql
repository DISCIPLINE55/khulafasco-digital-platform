
-- ==========================================
-- 006: Storage Buckets
-- ==========================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('student-photos',  'student-photos',  true,  5242880,  ARRAY['image/jpeg','image/png','image/webp']),
  ('staff-photos',    'staff-photos',    true,  5242880,  ARRAY['image/jpeg','image/png','image/webp']),
  ('gallery',         'gallery',         true,  20971520, ARRAY['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm']),
  ('documents',       'documents',       false, 20971520, ARRAY['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
  ('downloads',       'downloads',       true,  20971520, ARRAY['application/pdf','application/zip','application/msword']),
  ('report-cards',    'report-cards',    false, 10485760, ARRAY['application/pdf']),
  ('certificates',    'certificates',    false, 10485760, ARRAY['application/pdf','image/jpeg','image/png']),
  ('media',           'media',           true,  20971520, ARRAY['image/jpeg','image/png','image/webp','image/gif','video/mp4'])
ON CONFLICT (id) DO NOTHING;

-- Storage policies: student-photos (public read, auth upload)
CREATE POLICY "student_photos_public_read"
  ON storage.objects FOR SELECT USING (bucket_id = 'student-photos');
CREATE POLICY "student_photos_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'student-photos' AND auth.role() = 'authenticated');
CREATE POLICY "student_photos_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'student-photos' AND is_staff());

-- staff-photos
CREATE POLICY "staff_photos_public_read"
  ON storage.objects FOR SELECT USING (bucket_id = 'staff-photos');
CREATE POLICY "staff_photos_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'staff-photos' AND auth.role() = 'authenticated');
CREATE POLICY "staff_photos_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'staff-photos' AND is_staff());

-- gallery (public read, staff write)
CREATE POLICY "gallery_public_read_storage"
  ON storage.objects FOR SELECT USING (bucket_id = 'gallery');
CREATE POLICY "gallery_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'gallery' AND is_staff());
CREATE POLICY "gallery_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'gallery' AND is_staff());

-- media (public read, staff write)
CREATE POLICY "media_public_read_storage"
  ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "media_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'media' AND is_staff());
CREATE POLICY "media_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'media' AND is_staff());

-- downloads (public read, staff write)
CREATE POLICY "downloads_public_read_storage"
  ON storage.objects FOR SELECT USING (bucket_id = 'downloads');
CREATE POLICY "downloads_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'downloads' AND is_staff());
CREATE POLICY "downloads_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'downloads' AND is_staff());

-- documents (private: authenticated owner only)
CREATE POLICY "documents_own_read"
  ON storage.objects FOR SELECT USING (
    bucket_id = 'documents' AND (auth.uid() = owner OR is_staff()));
CREATE POLICY "documents_auth_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'documents' AND auth.role() = 'authenticated');
CREATE POLICY "documents_own_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'documents' AND (auth.uid() = owner OR is_staff()));

-- report-cards (private: own student + staff)
CREATE POLICY "rc_own_read"
  ON storage.objects FOR SELECT USING (
    bucket_id = 'report-cards' AND (auth.uid() = owner OR is_staff()));
CREATE POLICY "rc_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'report-cards' AND is_staff());
CREATE POLICY "rc_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'report-cards' AND is_staff());

-- certificates (private: own + staff)
CREATE POLICY "cert_own_read"
  ON storage.objects FOR SELECT USING (
    bucket_id = 'certificates' AND (auth.uid() = owner OR is_staff()));
CREATE POLICY "cert_staff_write"
  ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'certificates' AND is_staff());
CREATE POLICY "cert_staff_delete"
  ON storage.objects FOR DELETE USING (
    bucket_id = 'certificates' AND is_staff());
