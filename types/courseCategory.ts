export interface CourseCategory {

  id?: string;

  name: string;

  slug: string;

  description: string;

  icon?: string;

  banner?: string;

  parentCategory?: string;

  sortOrder: number;

  active: boolean;

  seoTitle?: string;

  seoDescription?: string;

  createdAt?: any;

}