import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/img/logos.png"
      alt="logo"
      width={300}
      height={300}
      className="size-full object-cover"
    />
  );
}
