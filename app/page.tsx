import { FloatingChat } from "@/components/chat/floating-chat";
import { getStandaloneChatBootstrap } from "@/lib/chat/bootstrap";

export default async function Home() {
  const bootstrap = await getStandaloneChatBootstrap();

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(22,163,74,0.1),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(134,239,172,0.16),transparent_30%)]" />

      <section className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-8 sm:px-10 sm:py-12">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            Standalone migration sandbox
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl font-heading text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
              Nutrition chatbot rebuilt for the new site stack.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              This sandbox keeps the chatbot independent for now, but its
              structure is already shaped for routed user identity, accessible
              courses, and future merge work with the new Health Academy site.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-base">
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-muted-foreground">Mock user</p>
              <p className="font-semibold text-foreground">{bootstrap.user.name}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-muted-foreground">Accessible courses</p>
              <p className="font-semibold text-foreground">
                {bootstrap.courseSummaries.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-muted-foreground">Storage</p>
              <p className="font-semibold text-foreground">Per-user local file</p>
            </div>
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-muted-foreground">Threads ready</p>
              <p className="font-semibold text-foreground">
                {bootstrap.conversationSummaries.length}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-xl space-y-3 rounded-3xl border border-border bg-white/85 p-6 shadow-xl shadow-primary/5 backdrop-blur">
          <p className="text-base font-semibold uppercase tracking-[0.25em] text-primary/80">
            Built for later routing
          </p>
          <p className="text-base leading-8 text-muted-foreground">
            Open the widget in the lower-right corner. It keeps conversation
            history per user and can answer from all accessible courses or focus
            on a selected course, which maps cleanly to future auth and course
            data wiring.
          </p>
        </div>
      </section>

      <FloatingChat
        courseSummaries={bootstrap.courseSummaries}
        initialConversationId={bootstrap.initialConversationId}
        initialConversationSummaries={bootstrap.conversationSummaries}
        initialUser={bootstrap.user}
      />
    </main>
  );
}
