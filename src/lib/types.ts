export interface ProfileLinks {
  name: string;
  description: string;
  image?: string;
  links: Link[];
}

export interface Link {
  name: string;
  icon: "instagram" | "facebook" | "github" | "website";
  link: string;
}
