# Newsletter form cutover

The visual form and stylesheet are unchanged. Submissions now go to the dedicated public newsletter ingress rather than Mailchimp. No API key or database connection is present in this website. The email owner confirms via a separate single-use link before consent is recorded.

**Do not merge or deploy until the Mailchimp subscriber/exclusion imports are verified and the matching admin/ingress signup release has been configured, deployed, and tested in an explicitly approved isolated configuration.** The endpoint is deliberately unavailable until enabled on the admin. Verify the original newsletter flow remains intact until cutover. If the new route is not available, the form preserves the email/name and gives a generic retry message rather than claiming success. Roll back this website change if necessary; do not restart Mailchimp delivery before reconciling withdrawals.
