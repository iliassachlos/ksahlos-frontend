import { Container } from "@mui/material";
import { Stack } from "@mui/system";
import type { FC, ReactNode } from "react";
import { Header } from "./header";
import { HEADER_HEIGHT } from "@/data/globals";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

export const Layout: FC<{ children: ReactNode }> = ({ children }) => {
  useScrollToTop();

  return (
    <Stack
      direction="column"
      sx={{
        justifyContent: "center",
        alignItems: "flex-start",
        alignSelf: "stretch",
      }}
    >
      <Header />
      <Container maxWidth="lg" sx={{ mt: `${HEADER_HEIGHT}px` }}>
        {children}
      </Container>
    </Stack>
  );
};
