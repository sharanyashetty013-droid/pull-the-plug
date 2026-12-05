<div align="center">

# Pull the Plug

### Your code passed every test. Then the server crashed mid-save.

**Pull the Plug crash-tests your data-saving code inside Jira, and remembers when the same bug hurt your team before.**

![Forge](https://img.shields.io/badge/Atlassian-Forge-0052CC?logo=atlassian&logoColor=white)
![Rovo](https://img.shields.io/badge/Rovo-agent-6554C0)
![Go](https://img.shields.io/badge/Go-crash%20service-00ADD8?logo=go&logoColor=white)
![Codegeist](https://img.shields.io/badge/Codegeist-2026-172B4D)
![License](https://img.shields.io/badge/license-MIT-green)

[**Watch the demo**](https://youtu.be/8TXv5YyQy5s) &nbsp;·&nbsp; [**Install on Jira**](https://developer.atlassian.com/console/install/c57dcf55-4204-439f-a83c-45b0994af2ed?signature=AYABeDHBHGAicSwA9cSR5igvwwMAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB1%2FgCg9z8T9UK1%2F%2Bhfww2gQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDFdNZU6OS2Eh4T9XagIBEIA7BrQVtnhHBOIlV8rU6%2BjcaVj8q1BTqMcLh4FWJ8VhmPZ58dY25%2BYU%2FRm6%2F7LiB%2Bwxq1GKSD6u7mXVLxEAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgFhOwtlVomzHLvMb2UeZ%2B1zAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMpjOvlY7MZ0ItLXmMAgEQgDv2C2HHhUnpYLlcOsGGA%2FtuDA8RybbarkwJBu%2FQmcUKWCBKfYTLhZ%2Fd1JpVL4rlsuH321aBEnpvvEFU%2FAAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEATicrQ1inm1tNhj7mJLfqsQAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzJXhVD%2F2PAH6OudKcCARCAO%2FXsN%2F3xDtkry81MDX59yqhG%2BEk3vdjKeMAKUldGj2sSnQeSEIF0cQqCe41lQjLZ0IDEFt7FDQJudVG9AgAAAAAMAAAQAAAAAAAAAAAAAAAAAJSPhQ4LpH%2Ba4FFJWv9jmej%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKhP1gn%2BeQ4Ed96meBrTfPqg17lDXROAy2tpp%2B2ApDRyYmJBW9vniBrLoo%2FfCzz1GE%2FzPulYQr1kdxyi9Gv5Ksi2Fo%3D&product=jira) &nbsp;·&nbsp; [Crash service](https://github.com/sharanyashetty013-droid/crash-service) &nbsp;·&nbsp; [midsave](https://github.com/sharanyashetty013-droid/midsave)

<br>

![Pull the Plug in Jira](docs/demo.gif)

</div>

<br>

## Don't guess. Pull the plug.

Every AI reviewer will *say* "this might lose data." Pull the Plug **proves it**: it kills your program in the middle of saving, again and again, and checks what survived.

```text
Pull the plug: torn writer

  Data lost in 9 of 10 crashes
  run 1   killed after  505 ms   BROKEN at line 10
  run 2   killed after 1187 ms   BROKEN at line 24
  run 3   killed after 1868 ms   BROKEN at line 38
  replay these exact crashes with seed 42

  This happened before
  CLSD-6  Orders lost after server crash
```

<br>

## Three things it does

**1. Crashes your code for real.** 10 crash runs, a checker after each one, and a seed to replay every failure.

**2. Remembers your team's incidents.** When data is lost, it finds past Jira incidents about the same bug, so old lessons don't get forgotten.

**3. Explains it in Rovo.** Ask **Crash Coach** *"Is this code crash-safe?"* and get the real numbers and the fix in plain words.

<br>

## Why it's different

|  | AI code reviewers | Incident tools | **Pull the Plug** |
|---|:---:|:---:|:---:|
| Actually crashes the code | No | No | **Yes** |
| Replayable proof | No | No | **Yes** |
| Connects new code to past incidents | No | After the outage | **Before the merge** |

<br>

## How it works

```mermaid
flowchart LR
    A[Jira issue panel] --> C[Forge app]
    B[Rovo: Crash Coach] --> C
    C -- crash test --> D[Go crash service<br/>on Render]
    D --> E[midsave<br/>kill mid-save x10]
    E -- result --> C
    C -- data lost? --> F[Jira search<br/>past incidents]
```

<br>

## Try it in 2 minutes

1. [Install the app](https://developer.atlassian.com/console/install/c57dcf55-4204-439f-a83c-45b0994af2ed?signature=AYABeDHBHGAicSwA9cSR5igvwwMAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB1%2FgCg9z8T9UK1%2F%2Bhfww2gQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDFdNZU6OS2Eh4T9XagIBEIA7BrQVtnhHBOIlV8rU6%2BjcaVj8q1BTqMcLh4FWJ8VhmPZ58dY25%2BYU%2FRm6%2F7LiB%2Bwxq1GKSD6u7mXVLxEAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgFhOwtlVomzHLvMb2UeZ%2B1zAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMpjOvlY7MZ0ItLXmMAgEQgDv2C2HHhUnpYLlcOsGGA%2FtuDA8RybbarkwJBu%2FQmcUKWCBKfYTLhZ%2Fd1JpVL4rlsuH321aBEnpvvEFU%2FAAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEATicrQ1inm1tNhj7mJLfqsQAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzJXhVD%2F2PAH6OudKcCARCAO%2FXsN%2F3xDtkry81MDX59yqhG%2BEk3vdjKeMAKUldGj2sSnQeSEIF0cQqCe41lQjLZ0IDEFt7FDQJudVG9AgAAAAAMAAAQAAAAAAAAAAAAAAAAAJSPhQ4LpH%2Ba4FFJWv9jmej%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKhP1gn%2BeQ4Ed96meBrTfPqg17lDXROAy2tpp%2B2ApDRyYmJBW9vniBrLoo%2FfCzz1GE%2FzPulYQr1kdxyi9Gv5Ksi2Fo%3D&product=jira) on your Jira Cloud site.
2. Create an issue labelled `incident`: *"Orders lost after server crash. A crash during save left a torn write."*
3. Open another issue → **pull-the-plug** → **torn writer**. Red card: data lost. Yellow card: this happened before.
4. Try **safe writer** for a green card, or ask **Crash Coach** in Rovo.

<br>

## Under the hood

**Forge** UI Kit issue panel and Rovo agent · **Jira** search for past incidents · **Go** crash service on Render · **[midsave](https://github.com/sharanyashetty013-droid/midsave)**, my open-source crash-testing engine

The crash service only runs built-in samples, needs an API key, and has a time limit. No Jira content or personal data leaves Atlassian. See [PRIVACY.md](PRIVACY.md).

**Next:** test your own repo, a Bitbucket merge check, power-cut mode, and Teamwork Graph matching.

<br>

<sub>**Disclosure:** midsave is my open-source project, started in November 2026 before this app, with outside contributors; `--json` was added during Codegeist. Everything else was built during the Codegeist 2026 submission period.</sub>

---

<div align="center">

Built by **Sharanya L Shetty** for Atlassian Codegeist 2026 · [MIT License](LICENSE)

</div>
