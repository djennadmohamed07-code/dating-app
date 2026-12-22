# Kindred Dating Club

An interactive dating-app prototype with discovery, filters, saved profiles, likes, matches, a local message inbox, and an editable profile.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server.
The local account demo is available at `login.html` and `register.html`.

## Deployment

This is a static site. The folder can be uploaded to Vercel Drop with `index.html` at its root.

## Demo scope

Profiles and illustrations are fictional. Activity, profile edits, and messages are stored in the current browser on this device. Messages do not reach other people. The prototype has no shared database or account system.
The login and registration pages use Supabase Auth. Profile and subscription records are stored in Supabase and protected by row-level security. Subscription choices are a demo product flow, not billing.
