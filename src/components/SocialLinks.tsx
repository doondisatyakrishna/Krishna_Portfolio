import {
  siGithub,
  siKaggle,
  siLinkedin,
  siLeetcode,
  siX,
  siGooglescholar,
  siMedium,
  siYoutube,
} from "simple-icons";
import { Globe } from "lucide-react";
import { useContent } from "../data";

export function SocialLinks() {
  const { profile: p } = useContent();
  const links = [
    { href: p.github, icon: siGithub },
    { href: p.linkedin, icon: siLinkedin },
    { href: p.kaggle, icon: siKaggle },
    { href: p.leetcode, icon: siLeetcode },
    { href: p.medium, icon: siMedium },
    { href: p.youtube, icon: siYoutube },
    { href: p.twitter, icon: siX },
    { href: p.scholar, icon: siGooglescholar },
    { href: p.website, icon: null },
  ].filter(({ href }) => href && /^https:\/\//i.test(href));
  if (!links.length) return null;
  return (
    <nav aria-label="Social profiles" className="mt-5 flex flex-wrap gap-2">
      {links.map(({ href, icon }) => {
        const label = icon?.title || "Website";
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="glass grid place-items-center size-11 rounded-xl text-zinc-800 hover:text-green-800 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-green-700 transition"
          >
            {icon ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5 fill-current"
              >
                <path d={icon.path} />
              </svg>
            ) : (
              <Globe aria-hidden="true" size={20} />
            )}
          </a>
        );
      })}
    </nav>
  );
}
