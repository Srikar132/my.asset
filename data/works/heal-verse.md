# Heal Verse

## The Problem

A health app has to turn messy input, like a photo of a meal or a one-line description, into numbers it can total up by day. It depends on a slow AI provider, and on phones that lose signal and retry requests.

This covers the server: diet plans, food, water and exercise logging, a dashboard and an AI chat.

## How It Fits Together

The server is a Spring Boot 3 REST API on Java 17, with PostgreSQL for storage and Flyway for schema changes. AI calls go to Groq through its OpenAI-compatible API, with a separate vision model for food photos.

The calorie and macro targets for a daily plan are calculated in Java from the user's profile. The model is asked to produce meals that fit them, and its JSON reply is parsed before anything is saved.

GitHub Actions runs the tests and builds the Docker image on pull requests. A merge to main publishes the image and deploys it to an EC2 instance.

## Decisions And Tradeoffs

**No database transaction around plan generation.** The model call takes seconds. Holding a row lock during it prevents duplicates, but also ties up a database connection. Instead, concurrent requests for the same user and day share one in-memory task, and only the final save is transactional. The tradeoff: two server instances could both call the model. A unique constraint on user and date keeps one plan.

**UTC in storage, local days in queries.** Logs are stored in UTC, while "today" is worked out in the user's own time zone. Storing local times would make queries simpler, but harder to interpret after travel. The server accepts named zones such as `Asia/Kolkata` and rejects fixed offsets, which carry no daylight-saving rules.

**Reading never generates.** Dashboard and summary requests use a stored plan if there is one, and otherwise fall back to targets from the profile. Meals appear only after someone asks for a plan, but a page load never waits for one.

## The Hard Part: Retries

A phone can send a meal, lose the response and send it again. Food, water, exercise and chat writes accept an `Idempotency-Key` header to handle this.

The server inserts the key before doing the work, so a unique constraint decides which request wins. A duplicate waits for the stored response, and is asked to retry later if that takes too long. If the work fails, the key is released. A claim abandoned by a crash expires, and old keys are purged on a schedule.

One gap remains. If the server saves the log but crashes before recording the response, a later retry can create a duplicate. Closing it means committing both together, which is harder when an AI call sits in the middle.

## Handling Health Data

- Passwords are hashed with BCrypt, and requests use signed, expiring tokens. The user id comes from the token.
- Repeated failed logins are throttled.
- The production profile turns off API docs and error details, and the container runs as a non-root user.
- Food photos are analysed but not stored.

Health data does leave the server: profile details, including health conditions and address, meal photos and chat messages are sent to Groq. The application adds no field-level encryption of its own.

## Not Done Yet

- There is no account deletion endpoint.
- The login throttle and shared plan generation live in memory, so they assume one instance.
- Missing values in a generated meal are filled with defaults rather than rejected.
- Tests run against an in-memory H2 database, not PostgreSQL.
- The voice assistant is switched off.
