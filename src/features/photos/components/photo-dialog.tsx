import type { Photo } from "@/types/photos";
import CloseIcon from "@mui/icons-material/Close";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Box, Dialog, IconButton, Stack } from "@mui/material";
import { useEffect, type FC } from "react";

type PhotoDialogProps = {
  photo: Photo;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
};

const controlButtonSx = {
  color: "white",
  bgcolor: "rgba(0, 0, 0, 0.45)",
  backdropFilter: "blur(6px)",
  "&:hover": { bgcolor: "rgba(0, 0, 0, 0.65)" },
};

const arrowButtonSx = {
  ...controlButtonSx,
  position: "fixed",
  top: "50%",
  transform: "translateY(-50%)",
  width: 48,
  height: 48,
};

export const PhotoDialog: FC<PhotoDialogProps> = ({
  photo,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };

    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, [onPrev, onNext]);

  const renderArrows = () => (
    <>
      {onPrev && (
        <IconButton
          onClick={onPrev}
          aria-label="Previous photo"
          sx={{ ...arrowButtonSx, left: { xs: 12, md: 32 } }}
        >
          <WestIcon />
        </IconButton>
      )}
      {onNext && (
        <IconButton
          onClick={onNext}
          aria-label="Next photo"
          sx={{ ...arrowButtonSx, right: { xs: 12, md: 32 } }}
        >
          <EastIcon />
        </IconButton>
      )}
    </>
  );

  const renderToolbar = () => (
    <Stack
      direction="row"
      sx={{
        position: "fixed",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        gap: 2,
      }}
    >
      <IconButton onClick={onClose} aria-label="Close" sx={controlButtonSx}>
        <CloseIcon />
      </IconButton>
    </Stack>
  );

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      slotProps={{
        backdrop: { sx: { backgroundColor: "rgba(0, 0, 0, 0.85)" } },
        paper: {
          sx: {
            bgcolor: "transparent",
            boxShadow: "none",
            m: 0,
            overflow: "visible",
            maxWidth: "none",
            maxHeight: "none",
          },
        },
      }}
    >
      <Box sx={{ position: "relative", display: "inline-flex" }}>
        <Box
          component="img"
          src={photo.url}
          alt={photo.title}
          sx={{
            display: "block",
            maxWidth: { xs: "92vw", md: "calc(100vw - 200px)" },
            maxHeight: "80vh",
            objectFit: "contain",
            borderRadius: 2,
          }}
        />
      </Box>

      {renderArrows()}
      {renderToolbar()}
    </Dialog>
  );
};
