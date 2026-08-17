# User Directory

A responsive user directory built as a frontend internship assignment using **Next.js, TypeScript, Tailwind CSS, and shadcn/ui**.

## Live Demo

**https://user-directory-dom.vercel.app**

## GitHub Repository

**https://github.com/scripter-kartik/user-directory**

## Features

- Fetches users from the DummyJSON public API
- Displays users in a responsive card-based layout
- Interactive user cards
- Individual user detail pages
- User avatars and profile information
- Loading states with skeleton UI
- Error handling
- User-not-found handling
- Responsive design for mobile, tablet, and desktop
- Type-safe API data using TypeScript
- Reusable React components
- Server-side data fetching with Next.js App Router

## Tech Stack

- **Next.js 16**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **DummyJSON API**

## Pages

### Home

The home page displays all available users in a responsive grid.

Each user card includes:

- Profile avatar
- Name
- Job title
- Email
- Location

Clicking a user card navigates to their individual profile.

### User Details

The user details page displays:

- Profile avatar
- Full name
- Username
- Email
- Phone number
- Age
- Company
- Job title
- Address
- City
- State
- Country

A back button allows users to return to the directory.

## Loading & Error Handling

The application includes dedicated loading states using Next.js `loading.tsx` files.

Error handling is implemented for:

- API request failures
- Invalid user IDs
- Users that do not exist

For example:

```text
/users/9999