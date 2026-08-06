
-- ==========================================
-- 003: CMS Tables
-- ==========================================

-- ---- site_settings ----
CREATE TABLE site_settings (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key         text UNIQUE NOT NULL,
  value       text,
  description text,
  is_public   boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_site_settings_upd BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- news_categories ----
CREATE TABLE news_categories (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text UNIQUE NOT NULL,
  slug        text UNIQUE NOT NULL,
  description text,
  color       text DEFAULT '#0E683C',
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_news_cat_upd BEFORE UPDATE ON news_categories
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- news ----
CREATE TABLE news (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  slug            text UNIQUE NOT NULL,
  excerpt         text,
  content         text,
  featured_image  text,
  category_id     uuid REFERENCES news_categories(id) ON DELETE SET NULL,
  status          content_status NOT NULL DEFAULT 'draft',
  published_at    timestamptz,
  scheduled_at    timestamptz,
  author_id       uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_featured     boolean NOT NULL DEFAULT false,
  view_count      integer NOT NULL DEFAULT 0,
  is_active       boolean NOT NULL DEFAULT true,
  deleted_at      timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  created_by      uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by      uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_news_upd BEFORE UPDATE ON news
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_news_status      ON news(status);
CREATE INDEX idx_news_published   ON news(published_at DESC);
CREATE INDEX idx_news_category    ON news(category_id);
CREATE INDEX idx_news_slug        ON news(slug);

-- ---- events ----
CREATE TABLE events (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  slug            text UNIQUE NOT NULL,
  description     text,
  content         text,
  featured_image  text,
  event_date      date NOT NULL,
  event_time      time,
  end_date        date,
  location        text,
  category        text DEFAULT 'general',
  status          content_status NOT NULL DEFAULT 'published',
  is_featured     boolean NOT NULL DEFAULT false,
  is_active       boolean NOT NULL DEFAULT true,
  deleted_at      timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  created_by      uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by      uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_events_upd BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_events_date   ON events(event_date);
CREATE INDEX idx_events_status ON events(status);

-- ---- gallery_albums ----
CREATE TABLE gallery_albums (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title         text NOT NULL,
  slug          text UNIQUE NOT NULL,
  description   text,
  cover_image   text,
  category      text DEFAULT 'general',
  is_active     boolean NOT NULL DEFAULT true,
  deleted_at    timestamptz,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  created_by    uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by    uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_gallery_albums_upd BEFORE UPDATE ON gallery_albums
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- gallery ----
CREATE TABLE gallery (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id    uuid NOT NULL REFERENCES gallery_albums(id) ON DELETE CASCADE,
  title       text,
  caption     text,
  url         text NOT NULL,
  media_type  text NOT NULL DEFAULT 'image' CHECK (media_type IN ('image','video')),
  sort_order  integer NOT NULL DEFAULT 0,
  is_active   boolean NOT NULL DEFAULT true,
  deleted_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_gallery_upd BEFORE UPDATE ON gallery
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_gallery_album ON gallery(album_id);

-- ---- media ----
CREATE TABLE media (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  file_path   text NOT NULL,
  public_url  text NOT NULL,
  mime_type   text NOT NULL,
  size_bytes  bigint,
  width       integer,
  height      integer,
  alt_text    text,
  folder      text DEFAULT 'general',
  is_active   boolean NOT NULL DEFAULT true,
  deleted_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_media_upd BEFORE UPDATE ON media
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_media_folder ON media(folder);

-- ---- pages ----
CREATE TABLE pages (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text NOT NULL,
  slug        text UNIQUE NOT NULL,
  content     jsonb DEFAULT '{}',
  meta_title  text,
  meta_desc   text,
  status      content_status NOT NULL DEFAULT 'published',
  is_active   boolean NOT NULL DEFAULT true,
  deleted_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_pages_upd BEFORE UPDATE ON pages
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_pages_slug ON pages(slug);

-- ---- page_sections ----
CREATE TABLE page_sections (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id    uuid NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  key        text NOT NULL,
  title      text,
  content    text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(page_id, key)
);
CREATE TRIGGER trg_page_sections_upd BEFORE UPDATE ON page_sections
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- announcements ----
CREATE TABLE announcements (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text NOT NULL,
  content     text NOT NULL,
  target_role role_name,
  is_pinned   boolean NOT NULL DEFAULT false,
  expires_at  timestamptz,
  is_active   boolean NOT NULL DEFAULT true,
  deleted_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_announcements_upd BEFORE UPDATE ON announcements
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- contact_messages ----
CREATE TABLE contact_messages (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name         text NOT NULL,
  email        citext NOT NULL,
  phone        text,
  subject      text NOT NULL,
  message      text NOT NULL,
  status       text NOT NULL DEFAULT 'new' CHECK (status IN ('new','read','replied','archived')),
  replied_at   timestamptz,
  replied_by   uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_active    boolean NOT NULL DEFAULT true,
  deleted_at   timestamptz,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_contact_upd BEFORE UPDATE ON contact_messages
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_contact_status ON contact_messages(status);

-- ---- newsletter_subscriptions ----
CREATE TABLE newsletter_subscriptions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email        citext UNIQUE NOT NULL,
  is_confirmed boolean NOT NULL DEFAULT false,
  is_active    boolean NOT NULL DEFAULT true,
  deleted_at   timestamptz,
  subscribed_at timestamptz NOT NULL DEFAULT now(),
  unsubscribed_at timestamptz,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_newsletter_upd BEFORE UPDATE ON newsletter_subscriptions
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_newsletter_email ON newsletter_subscriptions(email);

-- ---- faqs ----
CREATE TABLE faqs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question    text NOT NULL,
  answer      text NOT NULL,
  category    text DEFAULT 'general',
  sort_order  integer NOT NULL DEFAULT 0,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_faqs_upd BEFORE UPDATE ON faqs
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- navigation_menu ----
CREATE TABLE navigation_menu (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label       text NOT NULL,
  url         text,
  parent_id   uuid REFERENCES navigation_menu(id) ON DELETE CASCADE,
  sort_order  integer NOT NULL DEFAULT 0,
  target      text DEFAULT '_self',
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_nav_upd BEFORE UPDATE ON navigation_menu
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- downloads ----
CREATE TABLE downloads (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text NOT NULL,
  description text,
  file_url    text NOT NULL,
  category    text DEFAULT 'general',
  sort_order  integer NOT NULL DEFAULT 0,
  is_active   boolean NOT NULL DEFAULT true,
  deleted_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_downloads_upd BEFORE UPDATE ON downloads
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- testimonials ----
CREATE TABLE testimonials (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  role        text,
  content     text NOT NULL,
  avatar_url  text,
  rating      smallint CHECK (rating BETWEEN 1 AND 5),
  is_featured boolean NOT NULL DEFAULT false,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_testimonials_upd BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- RLS: CMS ----
ALTER TABLE site_settings          ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_categories        ENABLE ROW LEVEL SECURITY;
ALTER TABLE news                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE events                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_albums         ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery                ENABLE ROW LEVEL SECURITY;
ALTER TABLE media                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_sections          ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements          ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages       ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE navigation_menu        ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads              ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials           ENABLE ROW LEVEL SECURITY;

-- Public read for published content
CREATE POLICY "news_public_read"   ON news    FOR SELECT USING (status = 'published' AND is_active = true AND deleted_at IS NULL);
CREATE POLICY "news_staff_all"     ON news    FOR ALL    USING (is_staff());
CREATE POLICY "events_public_read" ON events  FOR SELECT USING (status = 'published' AND is_active = true AND deleted_at IS NULL);
CREATE POLICY "events_staff_all"   ON events  FOR ALL    USING (is_staff());
CREATE POLICY "gallery_public_read" ON gallery FOR SELECT USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "gallery_staff_all"   ON gallery FOR ALL    USING (is_staff());
CREATE POLICY "albums_public_read"  ON gallery_albums FOR SELECT USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "albums_staff_all"    ON gallery_albums FOR ALL    USING (is_staff());
CREATE POLICY "pages_public_read"   ON pages   FOR SELECT USING (status = 'published' AND is_active = true AND deleted_at IS NULL);
CREATE POLICY "pages_staff_all"     ON pages   FOR ALL    USING (is_staff());
CREATE POLICY "page_sections_public_read" ON page_sections FOR SELECT USING (is_active = true);
CREATE POLICY "page_sections_staff_all"   ON page_sections FOR ALL    USING (is_staff());
CREATE POLICY "news_cat_public"    ON news_categories FOR SELECT USING (is_active = true);
CREATE POLICY "news_cat_staff"     ON news_categories FOR ALL    USING (is_staff());
CREATE POLICY "faqs_public"        ON faqs   FOR SELECT USING (is_active = true);
CREATE POLICY "faqs_staff"         ON faqs   FOR ALL    USING (is_staff());
CREATE POLICY "nav_public"         ON navigation_menu FOR SELECT USING (is_active = true);
CREATE POLICY "nav_staff"          ON navigation_menu FOR ALL    USING (is_staff());
CREATE POLICY "downloads_public"   ON downloads FOR SELECT USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "downloads_staff"    ON downloads FOR ALL    USING (is_staff());
CREATE POLICY "testimonials_public" ON testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "testimonials_staff"  ON testimonials FOR ALL    USING (is_staff());
CREATE POLICY "announcements_public" ON announcements FOR SELECT USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY "announcements_staff"  ON announcements FOR ALL    USING (is_staff());
CREATE POLICY "site_settings_public" ON site_settings FOR SELECT USING (is_public = true);
CREATE POLICY "site_settings_auth"   ON site_settings FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "site_settings_admin"  ON site_settings FOR ALL    USING (is_super_admin());
CREATE POLICY "media_staff_all"      ON media FOR ALL    USING (is_staff());
CREATE POLICY "media_own_select"     ON media FOR SELECT USING (created_by = auth.uid());
-- Contact: public submit + own read + staff read all
CREATE POLICY "contact_insert"     ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "contact_staff_all"  ON contact_messages FOR ALL    USING (is_staff());
-- Newsletter: public subscribe + own read
CREATE POLICY "newsletter_insert"  ON newsletter_subscriptions FOR INSERT WITH CHECK (true);
CREATE POLICY "newsletter_own"     ON newsletter_subscriptions FOR SELECT USING (email = (SELECT email FROM profiles WHERE id = auth.uid()));
CREATE POLICY "newsletter_staff"   ON newsletter_subscriptions FOR ALL    USING (is_staff());
