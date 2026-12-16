import type { FooterProps } from "@/components/Footer";

const footerDataByRoute: Record<string, FooterProps> = {
  "/": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/publishing-services": {
    description:
      "Explore publishing support for every stage of your book, including ghostwriting, editing, cover design, audiobook production, marketing, and distribution. Choose the services that fit your manuscript and goals.",
  },
  "/publishing-services/book-publishing": {
    description:
      "Your next chapter begins with a conversation. Whether you have a completed manuscript, an unfinished draft, or an idea you’ve been waiting to share, NexiFire Publishing can help you identify the right path forward. Our publishing specialists will discuss your goals, explain your options, and recommend a personalized publishing plan based on your needs.",
  },
  "/publishing-services/ghost-writing": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/publishing-services/book-marketing": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/publishing-services/book-editing": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/publishing-services/book-cover-design": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/publishing-services/audio-book": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/our-books": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/who-we-are": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/pricing-packages": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/contact": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/blogs": {
    description:
      "NexiFire Publishing provides professional book publishing services to aspiring and established authors across the United States. From manuscript development and editing to cover design, publishing, and global distribution, our team helps bring your story to readers while protecting your creative control, copyright ownership, and author royalties.",
  },
  "/privacy-policy": {
    description:
      "Review how NexiFire Publishing collects, uses, and protects information shared through our website and services, along with the choices available to you.",
  },
  "/terms-condition": {
    description:
      "Read the terms for using the NexiFire Publishing website and services, including the responsibilities and conditions that apply to our publishing resources and support.",
  },
};

export function getFooterDataForRoute(pathname: string): FooterProps {
  const routeData = footerDataByRoute[pathname];
  if (routeData) return routeData;

  const blogSlug = pathname.match(/^\/blogs\/([^/]+)$/)?.[1];
  if (!blogSlug) return {};

  const articleTopic = blogSlug.replace(/[-_]+/g, " ");

  return {
    description: `Explore our article on ${articleTopic}. Find practical ideas and guidance to help you make informed decisions about writing, publishing, and reaching readers.`,
  };
}
