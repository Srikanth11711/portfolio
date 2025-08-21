import { profile } from '../data/profile';
import { FaLinkedin, FaGithub } from 'react-icons/fa6';
import { FaXTwitter } from 'react-icons/fa6';
import { SiGeeksforgeeks, SiLeetcode, SiCodeforces, SiCodechef } from 'react-icons/si';

function SocialLinks() {
  const s = profile.social;
  const items = [
    { label: 'LinkedIn', href: s.linkedin, icon: <FaLinkedin /> },
    { label: 'GitHub', href: s.github, icon: <FaGithub /> },
    { label: 'GFG', href: s.gfg, icon: <SiGeeksforgeeks /> },
    { label: 'LeetCode', href: s.leetcode, icon: <SiLeetcode /> },
    { label: 'Codeforces', href: s.codeforces, icon: <SiCodeforces /> },
    { label: 'CodeChef', href: s.codechef, icon: <SiCodechef /> },
    { label: 'X', href: s.twitter, icon: <FaXTwitter /> }
  ];
  return (
    <div className="socials">
      {items.filter(i => i.href).map((i) => (
        <a key={i.label} href={i.href} target="_blank" rel="noreferrer noopener" aria-label={i.label}>
          {i.icon}
          <span style={{ fontSize: 14 }}>{i.label}</span>
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;


