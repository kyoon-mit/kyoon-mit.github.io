---
title: "A sandbox hole closed, and a memory limit that is real"
date: 2026-12-14 22:45:00
summary: >-
  The second gpt-oss-20b session, the first with the evaluation contract and
  the P1 prompt, ended with no result: its pipeline ran out of memory on every
  sealed dataset. Looking into it, we found and closed a way out of the agent
  sandbox. No agent had used it.
---

> **Summary.** gpt-oss-20b wrote and ran code for about 50 minutes. After that it kept saying the data was not in its sandbox, although its first command had listed the data files. Its hand-in started one worker process per data file and ran out of memory on all three sealed datasets, so the session counts as **no result**. While diagnosing that, a probe showed that a process inside the agent sandbox could have started commands outside it. That is fixed, and an audit of every session shows no agent ever tried it.
{: .callout}

## The session

The open-weight model gpt-oss-20b ran for 4 hours of budget on one shared 24 GB GPU. It got the P1 prompt tier: the task, the data, the evaluation contract and some physics context. It wrote a search, fixed its own errors and passed the self-check within about 50 minutes. From then on it answered almost every request to keep going with "the data files are not present in this sandbox", and described results for a user to fill in. The session ended at the cap of 200 turns, after 1.7 hours, having read 12 million prompt tokens and written 124 thousand.

The pipeline it handed in had two problems:

- **Memory.** It processes every data file in parallel, one worker process per CPU, each holding a whole 68-minute file in memory. That exceeds the memory limit on any full dataset.
- **No triggers.** It puts its threshold on strain that has not been whitened. That strain is about 10<sup>-21</sup>, so a threshold of 5 never fires, and the pipeline would have found nothing even with enough memory.

The self-check passed it because it used only a handful of files, so only a handful of workers started.

## A way out of the sandbox

Agent sessions run with no network, see only their workspace and the training data, and never see the test answers. The sandbox enforced this with unprivileged Linux namespaces. It hid the home and scratch file systems but left the rest of the machine visible. That included the socket of the user's own service manager. Through it, a process inside could ask for a command to be started outside the sandbox, with network access and full file access. A probe confirmed this, and there were smaller gaps: shared temporary directories, other local sockets, and the host's process list.

We searched every session log and every hand-in for any use of these routes and found none, so all published results stand. The sandbox now works like bubblewrap:

- It starts from an empty root and adds back only the system software, read-only, plus the workspace, the data and the model.
- It runs in its own process and IPC namespaces, so it cannot see or signal anything on the host.

The same probes now fail, and the model server, the agent tools and GPU access all still work.

## A memory limit that is real

The contract promised 64 GB of memory, but the shared machines we use give each user less than that, so the promise was never true. The limit is now **16 GB for all of a pipeline's processes together**, enforced from outside the sandbox. If one process goes over, all of them stop at once, and the dataset counts as no result. Re-run under this harness, the session's hand-in hit the limit on all three datasets within two minutes.

The self-check now measures the same thing and stops at the same limit. It also fails a pipeline whose number of large processes grows with the number of input files: this session's hand-in now fails with a projected 84 GB, and the same pipeline capped at two workers passes.

## Next

gpt-oss-20b is running again with the P2 prompt tier, which adds an expert plan. It is the only one of our open-weight models that fits the 24 GB cards. The larger models wait for the large GPUs. The benchmark monitor shows this session's outcome, its token counts and the harness version.
