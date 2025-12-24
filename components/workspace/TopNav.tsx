"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";

export default function TopNav() {
  const pathname = usePathname();
  const navItems = pathname.split("/");
  console.log(navItems);
  return (
    <div className="flex justify-between capitalize items-center">
      <Breadcrumb>
        <BreadcrumbList>
          {navItems.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <BreadcrumbItem>
                <BreadcrumbLink href="/">{item}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </div>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{navItems.at(-1)}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className=" flex items-center gap-5 text-gray-500 ">
        <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage
              src="https://github.com/maxleiter.png"
              alt="@maxleiter"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage
              src="https://github.com/evilrabbit.png"
              alt="@evilrabbit"
            />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </div>
        <span>+12</span>
        <Button className="h-10" variant="outline">
          <Plus />
          <span>Add Member</span>
        </Button>
      </div>
    </div>
  );
}
