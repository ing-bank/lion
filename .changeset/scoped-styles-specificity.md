---
'@lion/ui': patch
---

ScopedStylesController increases its class scope specificity and passes the escaped host ID
as a second `scopedStyles` argument for use in ID selectors. Existing host IDs are preserved;
hosts without an ID receive the generated scoped class name as their ID.
Class-based scoping through the first argument is deprecated; use the ID argument instead.
