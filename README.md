# project-hope

The website for HOPE at Brown, built with [Next.js](https://nextjs.org). Content is managed in [Sanity](https://www.sanity.io).

## Running the site

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site works without any environment variables, but shows its starting content, has no events list and can't send signup emails.

## Content

### Editing (for HOPE members)

1. Go to `/studio` on the website and log in with the account you were invited with.
2. Pick what to change on the left:
   - **News**: articles. The home page shows the three newest; older ones keep their page, but nothing links to it.
   - **Home page**: introduction, main photo, mission and "Need Support?" text
   - **Meet Our Team & Leadership pages**: leaders, teams, photos, and which teams are listed under Our Mission on the home page
   - **Our Story page**: text, photos, statistics, Brown Daily Herald articles and videos
   - **Resources page**: the resource cards
   - **Join Us page**: text, plus the contact form, fund and donation links
   - **Contact & social links**: email, location, phone, Instagram, YouTube and Slack
3. Edits save as a draft as you type. Nobody sees them on the website until you press **Publish**.
4. Wait about a minute, then refresh the page. If you still see the old version, refresh once more.

Everything published is public, so get people's permission before adding their names, emails, bios or photos.

Events come from the HOPE Google Calendar, not from the Studio.

### First-time setup (for developers)

1. Create the project. Copy the project ID it prints.

   ```bash
   npx sanity login
   npx sanity projects create "HOPE at Brown" --dataset production --dataset-visibility public
   ```

2. Put the ID in `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Let the Studio connect from your computer, and copy the starting content into Sanity:

   ```bash
   npx sanity cors add http://localhost:3000 --credentials
   npm run cms:seed
   ```

   The address has to match exactly, including `http` and the port. If `npm run dev` picks another port because 3000 is busy, add that address too.

   `cms:seed` copies the text and photos from the code. It never overwrites a page that already exists, so if it times out, run it again.

4. Run `npm run dev` and log in at [http://localhost:3000/studio](http://localhost:3000/studio).
5. For the live site, set `NEXT_PUBLIC_SANITY_PROJECT_ID` with your host, redeploy, and allow its address too:

   ```bash
   npx sanity cors add https://your-site.example --credentials
   ```

6. Invite editors from the project's Members page (`npx sanity manage`). **On Sanity's free plan, invite them as Administrators.** New projects start on a trial that also offers an Editor role, but when it ends everyone who isn't an Administrator becomes a read-only Viewer. The free plan has 20 seats.

### How it works

| Path | Purpose |
| --- | --- |
| `sanity/schemas/` | The fields editors see |
| `sanity/structure.ts` | The Studio sidebar |
| `sanity/content.ts` | Loads published content for the pages |
| `sanity/default-content.ts`, `app/**/*-content.ts` | Starting content, used until Sanity is set up. Editing it doesn't change what's in Sanity. |
| `app/studio/` | Serves the Studio at `/studio` |

To make something new editable, add a field to the schema, then add it to the query and return value in `sanity/content.ts`.
