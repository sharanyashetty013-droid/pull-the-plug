# Pull the Plug

**Pull the plug before your users do.**

Pull the Plug is a Jira app (built on Atlassian Forge) that **crash-tests code that saves data**, then shows whether the **same bug has hurt your team before**.

Most code reviews only *read* code. Pull the Plug actually *crashes* it: it kills the program in the middle of saving, again and again, and checks whether the data survived. If data was lost, it searches your Jira for past incidents about the same bug, so the team doesn't repeat an old mistake.

Built for **Codegeist 2026** (Apps for Software Teams, plus the Best Agents bonus).

---

## The problem

- Some code loses or corrupts data if the app crashes **while saving**: a file written in two steps, a file overwritten in place, a payment retried twice.
- Normal tests never crash the app, so these bugs reach real users.
- When it happens, the team writes a postmortem and fixes it. Months later, a new change brings the same bug back, because nobody connects the new code to the old incident.

## What it does

1. **Crash test (real, not a guess).** From a Jira issue, press **Pull the plug**. Our crash service runs the program 10 times and kills it at random moments while it is saving. A checker then verifies the data.
2. **Proof.** The panel shows *"Data lost in 9 of 10 crashes"*, the exact runs that broke, and a **seed** to replay the same crashes.
3. **Team context.** If data was lost, the app searches Jira for issues labelled `incident` about the same bug and shows **"This happened before"** with links.
4. **Crash Coach (Rovo agent).** Ask Rovo *"Is this code crash-safe?"*. Crash Coach runs the same real crash test and explains the result and the fix in plain words.

## How it works

```
Jira issue panel  ─┐
                   ├─►  Forge function  ──►  crash service (Go, on Render)  ──►  midsave
Rovo: Crash Coach ─┘          │                     kills the program mid-save,
                              │                     runs the checker, returns JSON
                              ▼
                    Jira search (JQL): past issues
                    labelled "incident" about the same bug
```

- **Forge app** (`manifest.yml`, `src/`): UI Kit issue panel, a resolver, and a Rovo agent with one action, `run-crash-test`. Shared logic lives in `src/crash.js`.
- **Crash service** ([crash-service repo](https://github.com/sharanyashetty013-droid/crash-service)): a small Go web server with `/health` and `/crashtest`. It only runs its built-in sample programs, needs an API key, and runs each test in a fresh temporary folder with a time limit.
- **midsave** ([midsave repo](https://github.com/sharanyashetty013-droid/midsave)): the crash-testing engine. It starts a program, waits a random time, kills it, and runs a checker, many times. It prints results as JSON with `--json`.

## Try it

1. Install the app on your Jira Cloud site using the installation link from the Devpost submission.
2. Create an issue that describes a past incident, for example:
   - Summary: `Orders lost after server crash`
   - Description: `A crash during save left a torn write in the orders file. Fix: write to a temp file, then rename it.`
   - Label: `incident`
3. Open any other issue and open the **pull-the-plug** panel.
4. Click **Pull the plug: torn writer**. You should see a red *Data lost* card and a yellow *This happened before* card that links to your incident.
5. Click **Pull the plug: safe writer**. You should see a green *No data lost* card.
6. If your site has Rovo: **Ask Rovo**, choose **Crash Coach**, and ask *"Is this code crash-safe?"*.

The first test after a quiet period can take a little longer while the crash service wakes up.

## Current limits (honest)

- The crash service tests two built-in sample programs (`torn-writer` and `safe-writer`), not your own repository yet.
- A process kill is not a full power cut: data already handed to the operating system still reaches the disk. This catches app-level bugs (torn writes, unsafe file replacing), not every storage bug.
- Past incidents are matched by label and bug keywords, not by smarter similarity yet.

## Roadmap

- Crash-test your own repository and branch, configured with a small `.pullplug.yml` file
- Bitbucket merge check that blocks a pull request when data is lost
- Power-cut mode (drop data that was not flushed to disk)
- Save each result on the issue so the team's crash history grows
- Teamwork Graph integration for richer incident matching

## Disclosure

- **midsave** is my own open-source project, started in November 2026 (before this app). It has outside contributors (for example, the `--version` flag and a Python example). The `--json` output was added during Codegeist for this app.
- The Forge app, the Jira panel, incident search, the Crash Coach Rovo agent, and the crash service were built during the Codegeist submission period.
- I used AI assistance (Claude) to help write and debug code and documentation.

## Privacy

Pull the Plug does not store personal data. See [PRIVACY.md](PRIVACY.md).

## License

MIT
