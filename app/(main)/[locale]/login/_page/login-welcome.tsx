"use client";

import type { LoginPage } from "./use-login-page";

/** The operator's optional welcome title and text under the logo. Plain text: a blank line starts a paragraph, and React shows markup as typed. */
export function LoginWelcome({ page }: { page: LoginPage }) {
  const { isAddAccountMode, loginWelcomeText = "", loginWelcomeTitle = "" } = page;
  const title = loginWelcomeTitle.trim();
  // A literal "\n" counts as a line break: `docker run --env-file` keeps it as typed.
  const paragraphs = loginWelcomeText.replace(/\r\n?/g, "\n").replace(/\\n/g, "\n").trim().split(/\n{2,}/).filter(Boolean);
  if (isAddAccountMode || (!title && paragraphs.length === 0)) return null;
  return (
    <div className="px-8 pb-6 text-start space-y-2 [overflow-wrap:anywhere]" dir="auto" data-testid="login-welcome">
      {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}
      {paragraphs.map((p, i) => (
        <p key={i} className="text-sm text-muted-foreground whitespace-pre-line">{p}</p>
      ))}
    </div>
  );
}
