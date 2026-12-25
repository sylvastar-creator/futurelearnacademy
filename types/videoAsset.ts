import { Timestamp } from "firebase/firestore";

export type VideoProvider =
  | "upload"
  | "youtube"
  | "vimeo"
  | "bunny"
  | "aws"
  | "cloudflare"
  | "external";

export interface Subtitle {

  language:string;

  label:string;

  url:string;

}

export interface VideoQuality {

  label:string;

  url:string;

}

export interface VideoAsset{

  id?:string;

  courseId:string;

  sectionId:string;

  lessonId:string;

  title:string;

  description?:string;

  provider:VideoProvider;

  originalUrl:string;

  playbackUrl:string;

  thumbnail:string;

  duration:number;

  size:number;

  mimeType:string;

  subtitles:Subtitle[];

  qualities:VideoQuality[];

  watermark:boolean;

  downloadable:boolean;

  allowSpeedControl:boolean;

  allowPictureInPicture:boolean;

  allowFullscreen:boolean;

  autoplay:boolean;

  encodingStatus:
      |"Pending"
      |"Encoding"
      |"Ready"
      |"Failed";

  createdBy:string;

  createdAt?:Timestamp;

  updatedAt?:Timestamp;

}