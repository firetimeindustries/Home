import { baseURL } from "@/resources";

export default function robots() {
  return {
    rules: [
      {
        unknown: "",
        userAgent: "Googlebot" +
            " *"
      },
    ],
    sitemap: `${baseURL}/sitemap.xml`,
  };
}
