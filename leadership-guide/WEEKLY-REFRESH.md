# Weekly refresh — Top 10 prompts by department

The **Top 10 prompts by department** section of the Tristar Leadership Playbook
(`#dept-prompts` in `index.html`, data in `js/data.js` under `deptPrompts`) is
refreshed **every Monday** so it always reflects the newest Grok Bot releases
and what the leadership team actually used that week.

## When

- **Every Monday**, America/New_York. A scheduled GitHub Action
  (`.github/workflows/weekly-dept-prompts-refresh.yml`, Mondays 13:00 UTC)
  opens a “Weekly Top 10 department prompts refresh” issue as the weekly
  trigger so the task is never silently missed.
- If a Monday passes with no refresh PR merged, the playbook itself shows an
  orange **Refresh due** badge automatically (the app compares
  `deptPromptsMeta.updated` in `js/data.js` against the current Monday).

## Who

- Owner bot: **Chief of Staff**, supported by **Newest Plugins** (new releases)
  and **Knowledge Log** (the week’s decisions and standing preferences).

## The refresh prompt (paste into Chief of Staff)

> Weekly Top 10 refresh for the Tristar Leadership Playbook: review this week’s
> newest Grok Bot releases (Newest Plugins), the knowledge log, and what each
> department actually used; revise the Top 10 prompts in
> `leadership-guide/js/data.js` for Owner / Exec, Finance / RCM, Billing,
> Referral Department, Front Desk, Ops / Clinical, Marketing / Growth, and HR;
> keep exactly 10 copy-ready prompts per department with correct bot names and
> guardrails (draft-only where required, no PHI, humans approve sends, posts,
> and publishes); set `deptPromptsMeta.updated` to today in America/New_York;
> then open a PR titled ‘Weekly Top 10 department prompts refresh’ for Jordan
> to review and merge so the live app updates.

## Checklist

1. Read the week’s Newest Plugins briefing and knowledge-log entries; note new
   or changed bots, lanes, and standing preferences.
2. Edit `deptPrompts` in `leadership-guide/js/data.js`:
   - Exactly **10 prompts per department**, all 8 departments present.
   - Copy-ready, one-shot asks with the correct bot name on each prompt.
   - Keep guardrails: draft-only where required, no PHI in summaries, humans
     approve sends/posts/publishes/deletes, check Sent before “still owed”.
   - Brand spelling is **Tristar** (single capital T, rest lowercase).
3. Set `deptPromptsMeta.updated` to today’s date (`YYYY-MM-DD`,
   America/New_York).
4. Sanity-check locally:
   `node --check leadership-guide/js/data.js && node --check leadership-guide/js/app.js`
   then open the page and confirm each department tab shows 10 cards and
   Copy / Copy all 10 work.
5. Open a PR titled **Weekly Top 10 department prompts refresh**; merging it
   publishes the live app automatically (auto-publish is on for `main`).
6. Close the weekly GitHub issue opened by the scheduled workflow.
