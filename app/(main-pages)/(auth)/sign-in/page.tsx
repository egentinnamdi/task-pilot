import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { LockKeyhole, Mail } from "lucide-react";
import Image from "next/image";

export default function SignIng() {
  return (
    <div className="min-h-screen flex">
      <div className="w-2/4 relative  flex flex-col items-center justify-center">
        <div className=" h-1/4 absolute top-0 left-12">
          <Logo />
        </div>
        <form className="flex flex-col justify-center gap-5 text-gray-500 w-3/4 min-h-2/4 ">
          <h2 className="text-3xl font-bold text-gray-600">Login</h2>
          <span>Please login to continue to your account</span>
          <div className="space-y-3">
            <Label>Email</Label>
            <InputGroup className="h-11">
              <InputGroupInput placeholder="ex: example@domain.com" />
              <InputGroupAddon>
                <Mail />
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className="space-y-3">
            <Label>Password</Label>
            <InputGroup className="h-11">
              <InputGroupInput placeholder="Create a password" />
              <InputGroupAddon>
                <LockKeyhole />
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <Checkbox id="logged" />
              <Label htmlFor="logged">Keep me logged in</Label>
            </div>
            <Button variant="link" className="text-primary-500 font-normal">
              Forgot Password
            </Button>
          </div>
          <Button className="bg-primary-500 h-11 w-full">Sign in</Button>
        </form>
      </div>
      <div className="w-2/4 relative  my-7 text-white mr-16 rounded-2xl  bg-primary-500">
        <div className="px-10 pt-10 h-2/5 flex justify-center items-center flex-col text-center gap-5">
          <h1 className="text-5xl leading-tight font-bold">
            Effortlessly manage your tam and operations
          </h1>
          <p className="text-sm w-3/5 leading-relaxed">
            “What&apos;s needed is a sound intellectual framework for making
            decisions, and the ability to keep emotions from corroding that
            framework.”
          </p>
        </div>
        <div className="absolute bottom-0 h-3/5 left-0 right-0">
          <Image
            src="/img/overview.png"
            alt="overview"
            width={500}
            height={500}
            className="size-full object-top"
          />
        </div>
      </div>
    </div>
  );
}
