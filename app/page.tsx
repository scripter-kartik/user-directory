import { UserCard } from "@/components/ui/user-card";
import { User } from "@/types/user";

async function getUsers(): Promise<User[]> {
  const response = await fetch("https://dummyjson.com/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data = await response.json();

  return data.users;
}

export default async function Home() {
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                User Directory
              </h1>

              <p className="mt-2 text-muted-foreground">
                Browse and explore our users.
              </p>
            </div>

            <div className="rounded-full border bg-muted/50 px-3 py-1 text-sm text-muted-foreground">
              {users.length} users
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6">
          <h2 className="text-xl font-semibold">All Users</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Select a user to view their complete profile.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </section>
    </main>
  );
}