import {
  SiBluesky,
  SiDiscord,
  SiGithub,
  SiGitlab,
  SiLastdotfm,
  SiMastodon,
  SiMatrix,
  SiPeertube,
  SiReddit,
  SiSteam,
  SiTelegram,
  SiYoutube,
} from "@icons-pack/react-simple-icons";

import Card from "~/components/card";

const contacts = [
  { icon: SiMatrix, name: "Matrix" },
  { href: "https://t.me/vapron_va", icon: SiTelegram, name: "Telegram" },
  {
    href: "https://discord.com/users/483991031306780683",
    icon: SiDiscord,
    name: "Discord",
  },
  {
    href: "https://www.reddit.com/user/vapronva",
    icon: SiReddit,
    name: "Reddit",
  },
  {
    href: "https://www.youtube.com/channel/UCGL6LPNhwyoZYl-59uI5HSQ",
    icon: SiYoutube,
    name: "YouTube",
  },
  {
    href: "https://mastodon.vapronva.pw/@vapronva",
    icon: SiMastodon,
    name: "Mastodon",
    rel: "me",
  },
  {
    href: "https://peertube.vapronva.pw/@vprw",
    icon: SiPeertube,
    name: "PeerTube",
  },
  {
    href: "https://steamcommunity.com/profiles/76561199227681806/",
    icon: SiSteam,
    name: "Steam",
  },
  { href: "https://github.com/vapronva", icon: SiGithub, name: "GitHub" },
  { href: "https://git.horse/vapronva", icon: SiGitlab, name: "GitLab" },
  { href: "https://last.fm/user/vprw", icon: SiLastdotfm, name: "Last.fm" },
  {
    href: "https://bsky.app/profile/vapronva.ru",
    icon: SiBluesky,
    name: "Bluesky",
  },
];

export default function Contacts() {
  return (
    <Card
      id="contact"
      data-part="contacts"
      className="mt-3 shadow-[#2e3d59]/10 [--card-photo:url(https://cdn.engineering/vapronva-pw/images/idminebg/mc-2f7c-4.jpeg)] sm:mt-6 sm:p-7"
    >
      <div className="grid grid-cols-4 place-items-center gap-x-12 gap-y-2 max-[20rem]:grid-cols-3 max-[15rem]:grid-cols-2 sm:grid-cols-6 sm:gap-y-6 lg:grid-cols-12">
        {contacts.map(({ icon: Icon, name, ...link }) => (
          <a
            key={name}
            {...link}
            className={`text-center ${link.href ? "transition hover:drop-shadow-glow_sm_4" : "cursor-not-allowed text-gray-400"}`}
          >
            <Icon
              title=""
              className={`mx-auto mb-1 size-5 ${link.href ? "text-blue-100/80" : "opacity-80"}`}
              aria-hidden="true"
            />
            <p>{name}</p>
          </a>
        ))}
      </div>
    </Card>
  );
}
