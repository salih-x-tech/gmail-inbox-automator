# Gmail Inbox Automator

A rule-based automation tool built with Google Apps Script that keeps a Gmail inbox clean without manual effort.

## Problem
My inbox had 2,900+ threads with 2,500+ unread — mostly newsletters, promotions, and platform notifications burying important emails like job offers and dev tool alerts.

## Solution
A script that:
- Searches Gmail using Gmail's query syntax (e.g. `category:promotions`, `from:linkedin.com`)
- Applies custom labels (Newsletters, GitHub & Dev Tools, Coursework/University, Jobs & Internships)
- Archives and marks matched threads as read
- Runs automatically every night via a time-driven trigger

## How It Works
`sortInbox()` loops through a list of rules — each rule pairs a Gmail search query with a label. Matching threads get labeled, archived, and marked read in one pass.

## Tech Used
- Google Apps Script (JavaScript-based)
- Gmail API (via `GmailApp` service)
- Time-driven triggers for daily automation

## Setup
1. Open [script.google.com](https://script.google.com), create a new project
2. Paste `Code.gs` into the editor
3. Create labels in Gmail matching the ones referenced in the rules
4. Run once manually to grant permissions
5. Add a time-driven trigger (Triggers → Add Trigger → Day timer) to automate

## Result
Inbox unread count dropped from 2,500+ to a manageable, meaningful number — new noise now sorts itself daily.