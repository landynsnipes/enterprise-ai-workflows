# Claude adapter

1. Copy the `infrastructure-troubleshooter` directory (the folder that contains `SKILL.md`) into your Claude skills location, or upload it as a skill ZIP if your product supports that.
2. Confirm the directory name is `infrastructure-troubleshooter` and matches the `name` field in `SKILL.md`.
3. Start a conversation, attach sanitized evidence, and ask to apply this skill.
4. If Claude does not load the skill, paste the `SKILL.md` body and point it at [output-template.md](../output-template.md).

Do not fork `SKILL.md` into a Claude-only prompt.
