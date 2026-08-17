import Link from "next/link";
import { User } from "@/types/user";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

interface UserDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getUser(id: string): Promise<User | null> {
  const response = await fetch(`https://dummyjson.com/users/${id}`);

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export default async function UserDetailsPage({
  params,
}: UserDetailsPageProps) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">User not found</h1>

          <p className="mt-2 text-muted-foreground">
            The user you're looking for doesn't exist.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            Back to users
          </Link>
        </div>
      </main>
    );
  }

  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-4xl px-6 py-5">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to users
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-10">
        <Card>
          <CardHeader>
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <Avatar className="h-20 w-20">
                <AvatarImage
                  src={user.image}
                  alt={`${user.firstName} ${user.lastName}`}
                />
                <AvatarFallback className="text-xl">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="text-center sm:text-left">
                <CardTitle className="text-2xl">
                  {user.firstName} {user.lastName}
                </CardTitle>

                <p className="mt-1 text-muted-foreground">
                  @{user.username}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {user.company.title} at {user.company.name}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="font-semibold">Contact</h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {user.email}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {user.phone}
                </p>
              </div>

              <div>
                <h2 className="font-semibold">Personal</h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  Age: {user.age}
                </p>
              </div>

              <div>
                <h2 className="font-semibold">Company</h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {user.company.name}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {user.company.title}
                </p>
              </div>

              <div>
                <h2 className="font-semibold">Address</h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {user.address.address}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {user.address.city}, {user.address.state}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {user.address.country}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}