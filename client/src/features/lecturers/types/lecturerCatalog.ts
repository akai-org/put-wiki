export interface LecturerCatalogItem {
  slug: string;
  title?: string;
  name: string;
  photoUrl?: string | null;
  description: string;
  interests: string[];
  coursesCount: number;
}
