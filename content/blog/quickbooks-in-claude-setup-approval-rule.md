---
title: 'Claude can now work in your QuickBooks ledger. Set the approval rule first.'
date: '2026-12-26'
updated: '2026-12-26'
slug: quickbooks-in-claude-setup-approval-rule
seoTitle: 'QuickBooks in Claude: Set the Approval Rule'
description: 'QuickBooks in Claude can categorize and reconcile in your ledger. Before you connect it, decide who approves each change. A setup guide for owners.'
cluster: 'AI and Automation'
keyword: 'QuickBooks in Claude'
author: 'Manuel Diprés'
published: true
takeaways:
  - 'Intuit and Anthropic launched QuickBooks in Claude on December 8, 2026, for U.S. users on all Claude plans. It can read and change the general ledger in QuickBooks Online.'
  - 'Claude asks before it saves a change, but that is a default setting, not a fixed rule. An owner can turn the question off, so decide who approves what before you connect it.'
  - 'Start small: connect the plugin, pick one job such as categorizing the bank feed, name one person to approve, and leave the wider settings off until that job runs clean for a full monthly close.'
faq:
  - q: 'What can Claude do in QuickBooks now?'
    a: 'With the Intuit QuickBooks plugin, Claude can categorize transactions, reconcile accounts, manage bills, and draft reminders for overdue invoices in QuickBooks Online. Changes are logged in QuickBooks.'
  - q: 'Does Claude save changes without asking me?'
    a: 'Not by default. Intuit says nothing is saved until you approve it. You can change that in the connector settings, and a rule you approve keeps adding matching transactions without asking again. If you want a person on every change, leave those settings off and write that down.'
  - q: 'Who can use QuickBooks in Claude?'
    a: 'Anthropic says it is available in the U.S. on all Claude plans. Intuit says it works with QuickBooks Online, not QuickBooks Desktop. On Claude Team and Enterprise plans, an Owner or Primary Owner adds it first.'
  - q: 'What should a tax practice set up first?'
    a: 'One job and one person who approves, on the firm''s own books. The Intuit Accountant Suite plugin, for managing clients'' books, is in beta in the U.S. Test it on a few files before you use it for client work.'
sources:
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'ask Claude to categorize transactions, reconcile accounts, manage bills, and draft reminders for overdue invoices, then review and approve changes before they''re saved'
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'The Intuit Accountant Suite plugin (beta) lets accountants manage all of their clients'' books in one place'
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'Intuit QuickBooks in Claude is available today in the U.S. on all Claude plans.'
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'Your books stay in QuickBooks. You choose what to share with Claude and can disconnect the plugin at any time.'
  - url: 'https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/'
    publisher: 'Intuit QuickBooks'
    title: 'QuickBooks in Claude: Start effortlessly & manage your books in the chat'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'by default, nothing is saved to QuickBooks until you approve it'
  - url: 'https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/'
    publisher: 'Intuit QuickBooks'
    title: 'QuickBooks in Claude: Start effortlessly & manage your books in the chat'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'Anthropic does not use the data Claude retrieves through the QuickBooks plugin to train its models.'
  - url: 'https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/'
    publisher: 'Intuit QuickBooks'
    title: 'QuickBooks in Claude: Start effortlessly & manage your books in the chat'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'QuickBooks in Claude works with QuickBooks Online, not QuickBooks Desktop.'
  - url: 'https://support.claude.com/en/articles/18795823-use-intuit-quickbooks-in-claude'
    publisher: 'Anthropic Support'
    title: 'Use Intuit QuickBooks in Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'You control when Claude asks before making changes in QuickBooks. Set this per tool in your connector settings. Changes are logged.'
  - url: 'https://support.claude.com/en/articles/18795823-use-intuit-quickbooks-in-claude'
    publisher: 'Anthropic Support'
    title: 'Use Intuit QuickBooks in Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'If you''re on a Team or Enterprise plan, an Owner or Primary Owner needs to add the plugin and connector first.'
  - url: 'https://support.claude.com/en/articles/18795823-use-intuit-quickbooks-in-claude'
    publisher: 'Anthropic Support'
    title: 'Use Intuit QuickBooks in Claude'
    published: '2026-12-08'
    retrieved: '2026-12-26'
    quote: 'If you approve a rule that adds transactions automatically, future matches are added without asking you.'
---

QuickBooks in Claude launched on December 8, 2026. It lets Claude read and change your books, so the first decision isn't which job to give it. It's who approves each change before it's saved. Make that decision before you connect anything.

![Diagram of the QuickBooks in Claude setup: connect the Intuit QuickBooks plugin, pick one job such as bank feed categorization, a named person approves every change, and the change log in QuickBooks records what posted](/diagrams/quickbooks-in-claude-setup-approval-rule.svg)

## What Claude can do in your books now

Intuit and Anthropic announced it on December 8, 2026. Anthropic says you can ask Claude to categorize transactions, reconcile accounts, manage bills, and draft reminders for overdue invoices, then review and approve the changes before they're saved. It can read and write in the general ledger, the master record of your business, inside QuickBooks Online.

Two limits matter before you connect it. Intuit says it works with QuickBooks Online, not QuickBooks Desktop. Anthropic says it's available in the U.S. on all Claude plans, and on Team and Enterprise plans an Owner or Primary Owner adds it first.

A separate plugin, Intuit Accountant Suite, lets accountants manage their clients' books in one place. It's in beta in the U.S. Test it, and don't run client work on it in tax season.

## Asking you first is a setting, not a rule

Read this sentence twice. Intuit says that by default, nothing is saved to QuickBooks until you approve it. "By default" means the setting can change.

Anthropic's guide says you control when Claude asks, tool by tool, in the connector settings. Choose "Always allow" or "Allow for all scheduled runs," and Claude makes changes without asking each time. Approve a rule that adds transactions automatically, and future matches go in without asking you either.

Those settings have their place. A bookkeeper who has approved the same vendor fifty times doesn't need to be asked again. But the owner should make that choice, in writing, with a name on it. It shouldn't happen because someone clicked through a setup screen in December.

## Start with one job and one person

Keep the first setup small. Install the Intuit QuickBooks plugin from the Claude Marketplace, sign in with the Intuit account that holds the company, and pick one job. Categorizing the bank feed is a good first one, because there's a lot of it and the mistakes are easy to see. Reconciling one account is another, because the statement either matches or it doesn't.

Then name one person to approve. That person reads every change Claude proposes, checks the change log in QuickBooks against what they approved, and writes down where Claude guessed wrong. Approve vendor rules one at a time, because a rule keeps working without asking again. When that one job runs clean for a full monthly close, add the next one.

## What the change log tells you

Changes are logged in QuickBooks. Anthropic also describes a traceable ID that links each change to the conversation behind it, so you can see what Claude proposed and what you approved. Pull a few entries every month and match them. You'll see where a wrong category got in, and who let it through.

Both companies also say what happens to your data. Anthropic says your books stay in QuickBooks, you choose what to share, and you can disconnect the plugin at any time. Intuit says Anthropic doesn't use the data Claude gets through the plugin to train its models. Those are the vendors' own statements. If you keep books for clients, check them against your client agreements before you connect anything.

## If you run a tax practice, test it on yourself

Accountant Suite is the part a tax practice will want: every client's books in one place. It's also a beta. Run the QuickBooks plugin on your own firm's books first, with the approval rule written down, through one monthly close. Then try Accountant Suite on a few client files with the same rule, and keep someone on your current process until the beta ends.

## Want someone to look at the settings with you?

We set up tools in the owner's own account, and we use the same rule for all of them: one job, one person who approves, and a written note of what's allowed. Here is [how we help](/services/ai-automation/). The first call is free and takes 30 minutes. [Pick a time](/schedule/), share your screen, and we'll look at one tool together. We never need your password.

Not sure which job to start with? The free [Where to Automate First](/ai-automation/) worksheet scores the tasks your team repeats.

## Seven steps before Claude touches your books

1. Confirm that you use QuickBooks Online and that your Claude account is in the U.S. QuickBooks Desktop doesn't connect.
2. On a Team or Enterprise plan, have an Owner or Primary Owner add the Intuit QuickBooks plugin and connector.
3. Connect it and sign in with the Intuit account that holds the company. Choose what to share.
4. Write the approval rule: who approves, what they check, and which settings stay off. Start with "Always allow" off.
5. Pick one job and run it with approval on every change.
6. After the first monthly close, check the change log against what was approved. Fix vendor rules one at a time.
7. Add the next job only after the first one runs clean, and keep Accountant Suite on test files while it's in beta.
