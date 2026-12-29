import { SITE } from "../../../shared/config/site";
import type { IconName } from "../../../shared/ui/Icon";

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: IconName;
  copyValue?: string;
  external?: boolean;
}

export const CONTACTS: readonly ContactItem[] = [
  {
    id: "telegram",
    label: "Telegram",
    value: SITE.telegramHandle,
    href: SITE.telegramUrl,
    icon: "telegram",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: "mail",
    copyValue: SITE.email,
  },
  {
    id: "phone",
    label: "Телефон",
    value: SITE.phoneDisplay,
    href: SITE.phoneHref,
    icon: "phone",
    copyValue: SITE.phoneRaw,
  },
  {
    id: "github",
    label: "GitHub",
    value: SITE.githubLabel,
    href: SITE.githubUrl,
    icon: "github",
    external: true,
  },
];
