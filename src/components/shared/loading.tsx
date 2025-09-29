import { cn } from "@/lib/utils";
import { Flex } from "@radix-ui/themes";
import { Loader } from "lucide-react";

export const Loading = () => {
  return (
    <Flex
      justify="center"
      align="center"
      className={cn("animate-spin text-base font-bold mt-4", "text-primary")}
    >
      <Loader className="w-6 h-6" />
    </Flex>
  );
};
