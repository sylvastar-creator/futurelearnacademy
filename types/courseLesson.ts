export type LessonType =
  | "video"
  | "text"
  | "pdf"
  | "audio"
  | "image"
  | "youtube"
  | "vimeo"
  | "external"
  | "live"
  | "quiz"
  | "assignment"
  | "scorm";

export interface CourseLesson {

  id?: string;

  courseId: string;

  sectionId: string;

  title: string;

  slug: string;

  description: string;

  lessonType: LessonType;

  videoUrl?: string;

  youtubeUrl?: string;

  vimeoUrl?: string;

  externalUrl?: string;

  pdfUrl?: string;

  audioUrl?: string;

  imageUrl?: string;

  htmlContent?: string;

  duration: number;

  order: number;

  freePreview: boolean;

  downloadable: boolean;

  allowDiscussion: boolean;

  dripDays: number;

  published: boolean;

  attachments?: string[];

  transcript?: string;

  captions?: string;

  createdAt?: any;

  updatedAt?: any;

}