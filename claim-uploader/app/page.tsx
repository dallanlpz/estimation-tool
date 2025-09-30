"use client";

import { useState } from "react";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function Home() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    setErrorMessage(null);
    setStatus("loading");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const adjuster = formData.get("adjuster_estimate");
    const estimator = formData.get("estimator_estimate");
    const email = String(formData.get("email") ?? "").trim();

    // Basic client-side validation
    if (!email || !(adjuster instanceof File) || !(estimator instanceof File)) {
      setStatus("error");
      setErrorMessage("Please provide both PDFs and a valid email.");
      return;
    }

    try {
      const response = await fetch(
        "https://n8n.srv899036.hstgr.cloud/webhook/89c0be80-4033-421a-bb27-8e8a64084ce3",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      form.reset();
    } catch (error: unknown) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  }

  const isLoading = status === "loading";

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <main className="w-full max-w-xl">
        <div className="rounded-2xl border border-black/10 dark:border-white/15 shadow-sm bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
          <div className="p-6 sm:p-8">
            <h1 className="text-xl font-semibold tracking-tight mb-1">Upload Estimates</h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
              Send your PDFs and email. We will process and email your report.
            </p>

            <form onSubmit={handleSubmit} encType="multipart/form-data" aria-busy={isLoading}>
              <div className="space-y-5">
                <div>
                  <label htmlFor="adjuster_estimate" className="block text-sm font-medium mb-2">
                    Adjuster Estimate (PDF)
                  </label>
                  <input
                    id="adjuster_estimate"
                    name="adjuster_estimate"
                    type="file"
                    accept="application/pdf,.pdf"
                    required
                    disabled={isLoading}
                    className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-neutral-100 file:px-4 file:py-2 file:text-neutral-900 hover:file:bg-neutral-200 dark:file:bg-neutral-800 dark:file:text-neutral-100 dark:hover:file:bg-neutral-700 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="estimator_estimate" className="block text-sm font-medium mb-2">
                    Estimator Estimate (PDF)
                  </label>
                  <input
                    id="estimator_estimate"
                    name="estimator_estimate"
                    type="file"
                    accept="application/pdf,.pdf"
                    required
                    disabled={isLoading}
                    className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-neutral-100 file:px-4 file:py-2 file:text-neutral-900 hover:file:bg-neutral-200 dark:file:bg-neutral-800 dark:file:text-neutral-100 dark:hover:file:bg-neutral-700 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    required
                    disabled={isLoading}
                    className="block w-full rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-neutral-950 px-3 py-2 text-sm outline-none ring-0 focus:border-black/20 dark:focus:border-white/25 disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center w-full rounded-md bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 px-4 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-60"
                >
                  {isLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Submitting…
                    </span>
                  ) : (
                    "Submit"
                  )}
                </button>

                {status === "success" && (
                  <p className="text-sm text-green-600 dark:text-green-400" role="status" aria-live="polite">
                    Your request has been received. You will get an email with the report in 20–30 minutes.
                  </p>
                )}

                {status === "error" && (
                  <p className="text-sm text-red-600 dark:text-red-400" role="alert" aria-live="assertive">
                    {errorMessage ?? "There was an error submitting your request."}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
