import Link from "next/link";
import { User } from "@/types/user";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  return (
    <Link href={`/users/${user.id}`} className="block">
      <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
              />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <CardTitle className="truncate">
                {user.firstName} {user.lastName}
              </CardTitle>

              <p className="mt-1 truncate text-sm text-muted-foreground">
                {user.company.title}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-2">
          <p className="truncate text-sm">{user.email}</p>

          <p className="text-sm text-muted-foreground">
            {user.address.city}, {user.address.country}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}