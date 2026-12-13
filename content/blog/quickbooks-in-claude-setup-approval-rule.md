---
title: 'Claude can now work in your QuickBooks ledger. Set the approval rule first.'
date: '2026-12-13'
updated: '2026-12-13'
slug: quickbooks-in-claude-setup-approval-rule
seoTitle: 'QuickBooks in Claude: Set the Approval Rule'
description: 'QuickBooks in Claude lets Claude categorize and reconcile in your ledger. Set the approval rule first. A setup guide for firms with 10 to 500 employees.'
cluster: 'AI and Automation'
keyword: 'QuickBooks in Claude'
author: 'Manuel Diprés'
published: true
takeaways:
  - 'Intuit and Anthropic launched QuickBooks in Claude on December 8, 2026 for U.S. users on all Claude plans, with read and write access to the QuickBooks Online general ledger.'
  - 'Approval before anything is saved is the default setting, not a fixed rule. Settings exist that let Claude change the books without asking each time, so the approval rule is a setup decision the owner makes on day one.'
  - 'The safe setup is narrow: connect the plugin, pick one job such as bank feed categorization or reconciliation, name who approves, and leave the wider permissions off until that one job runs clean.'
faq:
  - q: 'What can Claude do in QuickBooks now?'
    a: 'With the Intuit QuickBooks plugin, Claude can categorize transactions, reconcile accounts, manage bills, and draft reminders for overdue invoices inside QuickBooks Online. Anthropic describes read and write access to the general ledger, and changes are logged in QuickBooks.'
  - q: 'Does Claude save changes without approval?'
    a: 'By default, nothing is saved until you approve it. That default can be changed: Anthropic documents settings that let Claude make changes without asking each time. A firm that wants a person on every change leaves those settings off and says so in writing.'
  - q: 'Who can use QuickBooks in Claude?'
    a: 'Anthropic says it is available in the U.S. on all Claude plans, and Intuit says it works with QuickBooks Online, not QuickBooks Desktop. On Claude Team and Enterprise plans, an Owner or Primary Owner adds the plugin and connector first.'
  - q: 'What should a tax practice set up first?'
    a: 'One job, one approver. Connect the plugin, run bank feed categorization or one reconciliation with approval on every change, and review the change log before widening access. The Intuit Accountant Suite plugin for managing client books is in beta in the U.S., so treat it as a test, not production.'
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
---

QuickBooks in Claude launched on December 8, 2026, and it puts Claude inside the general ledger, not next to it. For a firm with 10 to 500 employees, the question is no longer whether AI touches the books. The question is who approves each change before it posts, and that rule gets set during setup or it does not get set at all.

![Diagram of the QuickBooks in Claude setup: connect the Intuit QuickBooks plugin, pick one job such as bank feed categorization, a named person approves every change, and the change log in QuickBooks records what posted](/diagrams/quickbooks-in-claude-setup-approval-rule.svg)

## Claude now works inside the ledger

Intuit and Anthropic announced the launch on December 8, 2026. Anthropic says owners can ask Claude to categorize transactions, reconcile accounts, manage bills, and draft reminders for overdue invoices, then review and approve changes before they are saved. That is read and write access to the general ledger, the master record of the business, inside QuickBooks Online.

Two limits matter before anyone connects anything. Intuit says the plugin works with QuickBooks Online, not QuickBooks Desktop. Anthropic says it is available in the U.S. on all Claude plans, and on Team and Enterprise plans an Owner or Primary Owner adds the plugin and connector first. The separate Intuit Accountant Suite plugin, built for accountants managing client books in one place, is in beta in the U.S. Beta means test it. It does not mean run client work on it in tax season.

## Approval is the default, not the rule

Here is the sentence most owners will miss. Intuit states that by default, nothing is saved to QuickBooks until you approve it. Default is the load-bearing word. Anthropic's own setup guide says you control when Claude asks before making changes, set per tool in the connector settings, and it documents settings that let Claude proceed without asking each time.

That design is reasonable. A bookkeeper who has approved the same vendor rule fifty times does not need a prompt for the fifty-first. But the decision to stop asking belongs to the owner, in writing, with a name attached. It should never happen because someone clicked through a setup screen in December and nobody wrote down what was allowed. The approval rule is the setup. Everything else is installation.

## One job first, with a named approver

The setup that works is narrow. Connect the Intuit QuickBooks plugin from the Claude Marketplace, sign in with the Intuit account that holds the company, and pick one job. Bank feed categorization is the usual first job because the volume is real and the errors are visible. One account reconciliation is the other good candidate, because it ends with a statement that either matches or does not.

Then name the approver. One person, not a department. That person reviews every proposed change for the first job, checks the change log in QuickBooks against what they approved, and reports where Claude guessed wrong. Vendor rules get approved one at a time, because an approved rule applies to future matches without a fresh prompt. When that one job runs clean for a full close cycle, widen it. Not before.

## What the change log gives the owner

Changes are logged, and Anthropic describes a traceable ID linking each change to the conversation behind it: what Claude proposed and what the owner approved. That record is what makes the approval rule enforceable instead of decorative. An owner can sample the log, match approvals to postings, and see exactly where a wrong category entered the books and who let it in.

Data handling follows the same pattern of owner choice. Anthropic says your books stay in QuickBooks, you choose what to share, and you can disconnect the plugin at any time. Intuit says Anthropic does not use the data Claude retrieves through the plugin to train its models. Those are vendor statements, and a careful firm reads them as such: good terms, still worth confirming against the firm's own client agreements before client books are connected.

## Tax practices should treat beta as beta

For tax practices and accounting firms, the Accountant Suite plugin is the headline and the trap. Managing every client's books in one place, under the firm's own standards, is exactly the workflow firms want before tax season fills the calendar. It is also, by both companies' own words, a beta in the U.S.

The disciplined move is a test on the firm's own books first. Run the QuickBooks plugin on the practice itself, with the approval rule written down, through one monthly close. Then test Accountant Suite on a small set of client files with the same rule, and keep the manual path staffed until the beta earns production status. A firm that sells accuracy cannot outsource its first impression of a beta to a client's ledger.

## Dipriva sets up the connection and the rule

Dipriva sets up QuickBooks in Claude the same way it sets up every governed AI connection: one job, one approver, a written rule, and a log someone actually reads. That work sits inside [AI and automation](/services/ai-automation/) and inside the 90-day execution roadmap, where the bookkeeping job gets an owner and a date like every other lever. Owners who run their own books get the same treatment as firms: narrow first, widen on evidence.

Start with the [Where to Automate First](/ai-automation/) page, or [schedule a strategy session](/schedule/) and bring the one bookkeeping job your team complains about most. That job, plus the approval rule, is the whole first step.

## Seven setup steps before Claude touches the books

1. Confirm the company runs QuickBooks Online and the Claude account is a U.S. account. Desktop books do not connect.
2. On Team or Enterprise plans, have the Owner or Primary Owner add the Intuit QuickBooks plugin and connector first.
3. Connect the plugin and sign in with the Intuit account that holds the company. Choose what to share on purpose, not by default.
4. Write the approval rule before the first job: who approves, what they check, and which settings stay off.
5. Pick one job, bank feed categorization or one reconciliation, and run it with approval on every change.
6. Review the QuickBooks change log against the approvals after the first close. Fix vendor rules one at a time, each approved by name.
7. Widen access only after that job runs clean, and keep the Accountant Suite beta on test files until it proves itself.
