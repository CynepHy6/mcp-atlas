import { isJiraBearerHost } from "../../src/utils/jira-auth.js";
import { validateJiraConfig } from "../../src/utils/validation.js";

describe("isJiraBearerHost", () => {
    it.each([
        "https://jira.skyeng.link",
        "jira.skyeng.link",
        "jira.skyeng.link:8443",
        "https://JIRA.SKYENG.LINK:8443",
        "JIRA.SKYENG.LINK:8443",
        "https://skyeng.link/jira",
        "https://jira.skyeng.link.:8443",
    ])("treats %s as a Bearer (Server/DC) host", host => {
        expect(isJiraBearerHost(host)).toBe(true);
    });

    it.each([
        "https://company.atlassian.net",
        "https://jira.example.org/skyeng.link/../jira",
        "https://jira.skyeng.link.example.org",
        "https://notskyeng.link",
        "",
    ])("treats %s as a Basic host", host => {
        expect(isJiraBearerHost(host)).toBe(false);
    });
});

describe("validateJiraConfig and the Bearer host", () => {
    it("requires username when skyeng.link is only in the path", () => {
        expect(
            validateJiraConfig({
                host: "https://jira.example.org/skyeng.link/../jira",
                username: "",
                password: "",
                apiToken: "token",
            })
        ).toBe(
            "JIRA_USERNAME environment variable is not set (should be your email)"
        );
    });

    it("accepts a PAT without username on an upper-case Skyeng host", () => {
        expect(
            validateJiraConfig({
                host: "https://JIRA.SKYENG.LINK:8443",
                username: "",
                password: "",
                apiToken: "pat",
            })
        ).toBeNull();
    });
});
