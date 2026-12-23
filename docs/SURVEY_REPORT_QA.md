# Source checks for a survey story (free beta)

For data journalists, analysts and researchers reviewing a recurring survey story. Use only public or fictional source material in this example.

## Reproduce the editorial check

In the [free browser checker](https://verify.aiinfralab.dev/en/?utm_source=github), select the relevant source fields in this fictional source:

```text
Fictional survey: Respondents: 480; Completed: 360; Completion rate: 75%; Fieldwork ended: 2026-11-30. Note: Preliminary results only.
```

A draft includes 480 respondents, a rate entered without its unit, an incorrect date and the phrase "Final results only." Run these independent checks (include the spaces after the colons):

| Type | Before | Expected | After | Observed |
|---|---|---|---|---|
| number | Respondents: | 480 | ; Completed: | PASS |
| number | Completion rate: | 75 | ; Fieldwork ended: | UNKNOWN (unit mismatch) |
| date | Fieldwork ended: | 2026-12-01 | . Note: | FAIL |
| quote | — | Final results only. | — | FAIL |

Local engine 0.4.7-beta reproduced these outcomes on 2026-12-23. A unit mismatch is not a match. Review the intended unit before correcting it to 75%, the date to 2026-11-30 and the literal phrase to "Preliminary results only." Do not rewrite a draft simply to make it pass; establish the intended claim first.

This is agreement with selected source text, not evidence of source authenticity, survey methodology, semantic support or complete article coverage. The quote check is literal; untested claims still require editorial review.

## Try it on a second report

Re-run the same selected checks when you prepare the next public or fictional survey update. Record minutes spent locating evidence, re-entering or restoring the checks and resolving mismatches. No purchase or login is needed for the free browser check. Pro is not available for purchase today.

If you do this weekly or monthly, [share optional feedback](https://github.com/norihisa5/ai-verify/issues/1) with your approximate workflow time, recurring pain points and which steps you would pay to simplify. Never post confidential source text, credentials or customer details.

## Test a mixed revision in the same browser session (Web210)

First run the four checks above. Keep the source, check types, order and field anchors fixed. Then edit only the three expected values as described above, and run the check again. The revision summary should report **3 newly PASS, 0 no longer PASS, 0 unresolved** for these selected positions, with a separate verification ID. Confirm that the selected items still represent the intended claims. If the source or check structure changes, the immediate comparison is not applicable; use the separate comparison workflow.

The free browser workflow now handles mixed quote, number and date corrections together without discarding the earlier result. This is a local, same-session comparison, not automatic monitoring, semantic support or a full-document verdict. The expected results above are based on the fictional source, not on customer usage. Try it on two successive report reviews and tell us which steps were still repetitive.
