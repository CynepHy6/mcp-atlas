// Jira Server/Data Center принимает Personal Access Token как Bearer: логин в запрос не уходит.
// Остальные хосты с API-токеном (Atlassian Cloud) — Basic Auth email + токен.
// Решает только hostname: путь, порт, регистр и схема на выбор не влияют.
const BEARER_DOMAIN = "skyeng.link";

export function isJiraBearerHost(host: string): boolean {
    let hostname: string;
    try {
        hostname = new URL(host.includes("://") ? host : `https://${host}`)
            .hostname.replace(/\.$/, "");
    } catch {
        return false;
    }
    return hostname === BEARER_DOMAIN || hostname.endsWith(`.${BEARER_DOMAIN}`);
}
