# Automated timetable generator

## Problem

A department's timetable tool let an admin edit a schedule with no conflict detection, and showed no status anywhere, so nobody could tell a draft from the live one. Setup was ten flat menu items with no sense of progress.

## Move

I framed three problems from the audit, then made status a fixed part of the shell, replaced the accept-or-adjust binary with a three-tier severity model where blocking conflicts cannot be saved at all, and turned setup into a checklist with visible completion.

## Result

59 prototype screens, a 20-rule conflict taxonomy with 13 enforced in code, and a working implementation on a live database. Never tested with a real admin. That is the honest limit.
