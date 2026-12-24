# Nexus AI

## The problem

Turning a one-line product idea into running software takes several kinds of work: understanding the request, writing code, running it, checking it and deploying it. Nexus AI splits that work between AI agents, inside one workflow that can pause for the user and pick up later.

## Tech Stack

- Next.js
- FastAPI
- LangGraph with a Postgres checkpointer
- Celery and Redis
- Docker

## How it fits together

The FastAPI backend does not run agents inside a web request. It saves the message, queues a Celery task and returns. The worker drives a LangGraph graph and publishes events to Redis, which FastAPI forwards to the browser over server-sent events.

The graph has four roles. **Conductor** either replies or starts a build. **Artificer** writes and runs code in a Docker container with memory and CPU limits. **Guardian** tests the running app for security problems and can send it back for fixes. **Deployer** is meant to push to GitHub and deploy to Railway.

## Decisions and tradeoffs

**A checkpointed graph, not one long function.** The graph stops before Conductor to wait for the next message, and before Deployer to wait for environment variables. State lives in Postgres, so a waiting workflow does not occupy a worker. The cost is that resuming depends on getting state and interrupts exactly right.

**Redis pub/sub for progress.** It is a small bridge between worker and API, with no event log to manage. But nothing is buffered: a browser that is not connected misses those events. Redis Streams or a database event table would allow replay, with more to store and clean up.

**A bounded security loop.** Guardian ends its report with a small JSON verdict, which replaced searching the text for words like "CRITICAL". After at most two scans the workflow moves on. This stops endless fix cycles, but a missing or unreadable verdict counts as clean, and remaining issues do not block the next step.

## The hard part: failure

Each agent runs a tool-calling loop with a fixed step limit. Tool errors are returned to the model as text, so it can try something else.

Failures above that level are weaker. A crashed Celery task is retried once after 30 seconds, but the failure is reported and the stream closed first, so the browser does not follow the second attempt.

A failed build is also not stopped. Artificer records the error, yet the graph still goes to Guardian. With no running app, Guardian skips the scan, and the user is asked for deployment settings anyway. An explicit failure branch after Artificer is the missing piece.

## What is not done

- Deployment is not wired end to end. The worker creates a build record only when the graph has no build ID, but Artificer has already assigned one. Submitting environment variables then finds no active build.
- Progress events are not stored for replay.
- Final replies are split into words after generation, so this is not true token streaming.
- The live URL is assembled from the project name instead of being read from Railway.
- There are no working automated tests for the workflow.

## What it shows

The model call is a small part of an agent system. Most of the engineering is in state, handoffs, limits and what happens when a step fails.
