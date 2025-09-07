import { LucideIcon } from "lucide-react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Link from "next/link";

interface DashboardCardProps {
  description: string;
  title: string;
  subtitle: string;
  footer: string;
  icon: LucideIcon;
  url?: string;
}

export function DashboardCard({
  description,
  title,
  subtitle,
  footer,
  icon: Icon,
  url,
}: DashboardCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardDescription className="flex items-center justify-between">
          <h1>{description}</h1>
          <Icon className="size-4 text-foreground" />
        </CardDescription>
        <CardTitle className="text-4xl font-semibold">
          <h1>{title}</h1>
        </CardTitle>
      </CardHeader>
      <CardFooter className="flex flex-col items-start justify-start">
        <p className="text-sm font-semibold">{subtitle}</p>
        <CardDescription>
          {url ? (
            <Link href={url} className="hover:cursor-pointer hover:underline">
              <h1>{footer}</h1>
            </Link>
          ) : (
            <h1>{footer}</h1>
          )}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
