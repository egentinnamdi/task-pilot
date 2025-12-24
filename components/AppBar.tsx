import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Bell, Search, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AppBarItem({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center  justify-between ">
      {children}
      <div className="flex justify-around  items-center w-3/5">
        <InputGroup className="h-11 w-2/4">
          <InputGroupInput placeholder="Search" />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
        <div className="flex  items-center  flex-1 justify-center gap-5">
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-lg font-semibold">Moni Ray</span>
            <span className="text-gray-400">Admin</span>
          </div>
          <div className="border rounded-md size-12 text-gray-500 grid place-items-center">
            <Bell />
          </div>
          <div className="border rounded-md size-12 text-gray-500 grid place-items-center">
            <Settings />
          </div>
        </div>
      </div>
    </div>
  );
}
