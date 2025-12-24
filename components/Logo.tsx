import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-1 py-2">
      <div className="size-14">
        <Image
          src="/img/logoimage.png"
          alt="logo"
          width={300}
          height={300}
          className="size-full object-cover"
        />
      </div>
      <span className="text-2xl font-semibold text-gray-800">TaskPilot</span>
    </div>
  );
}
