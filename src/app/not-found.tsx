import SquiggleStack from "@/components/SquiggleStack";
import { Link } from "next-view-transitions";

const NotFound = () => {
  const nfLetters = ["4", "0", "4"].map((char, i) => ({ id: `nf-${i}`, char }));

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center overflow-hidden py-6">
      <SquiggleStack />

      <div className="bg-linkHover/40 my-12 flex flex-col items-center justify-center rounded-md p-10">
        <div className="mb-1 flex gap-2">
          {nfLetters.map(({ id, char }) => (
            <div
              key={id}
              className="font-cute-notes flex size-12 items-center justify-center text-5xl font-medium"
            >
              {char}
            </div>
          ))}
        </div>

        <div className="max-w-lg text-center">
          <p className="inline">
            This page seems to have run away to join the circus.
          </p>{" "}
          <p className="decoration-greeen hover:decoration-linkHover inline underline decoration-wavy transition-[background-color,border-radius,text-decoration-color] duration-300 hover:rounded-md hover:bg-blue-400">
            <Link href="/">Go home!</Link>
          </p>
        </div>
      </div>

      <SquiggleStack />
    </div>
  );
};

export default NotFound;
