import tailscaleIcon from '$lib/assets/tailscale-light.svg';
import syncthingIcon from "$lib/assets/syncthing.svg";
import { env} from "$env/dynamic/public";

const siteURL = env.PUBLIC_SITE_URL ?? 'localhost';

export const configs = [
    {
        id: 1,
        title: 'Tailscale',
        href: `https://console.tailscale.com/admin/`,
        icon: tailscaleIcon,
        styleVar: "--color-hover: #7c8cf8;"
    }, {
        id: 2,
        title: 'Syncthing',
        href: `https://${siteURL}:8384`,
        icon: syncthingIcon,
        styleVar: "--color-hover: #4a7fd4;"
    }
]
