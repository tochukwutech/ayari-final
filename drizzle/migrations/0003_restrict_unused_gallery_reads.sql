DROP POLICY IF EXISTS "Public galleries" ON public.work_photos;
CREATE POLICY "Admin reads photos" ON public.work_photos FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::app_role)));
REVOKE SELECT ON public.work_photos FROM anon;
DROP POLICY IF EXISTS "Gallery image viewing" ON storage.objects;
CREATE POLICY "Admin gallery image viewing" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'work-gallery' AND (select public.has_role((select auth.uid()), 'admin'::app_role)));