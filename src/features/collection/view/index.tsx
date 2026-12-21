import Masonry from "@mui/lab/Masonry";
import {
  Box,
  IconButton,
  Skeleton,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { useState, type FC } from "react";
import { useNavigate, useParams } from "react-router-dom";
import WestIcon from "@mui/icons-material/West";

import { PhotoDialog } from "@/features/photos/components/photo-dialog";
import { paths } from "@/routes/paths";
import { useGetCollectionQuery } from "@/store/apis/collections-api";

const SKELETON_HEIGHTS = [
  280, 380, 320, 420, 300, 360, 440, 290, 350, 410, 270, 390,
];

export const CollectionView: FC = () => {
  const { slug = "" } = useParams();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const { data: collection, isLoading } = useGetCollectionQuery(slug);

  const photos = collection?.photos ?? [];
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];
  const hasPrev = selectedIndex !== null && selectedIndex > 0;
  const hasNext = selectedIndex !== null && selectedIndex < photos.length - 1;

  const showPhotoAt = (offset: number) =>
    setSelectedIndex((index) => (index === null ? null : index + offset));

  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <>
      <Stack
        direction="column"
        sx={{
          justifyContent: "center",
          alignItems: "flex-start",
          alignSelf: "stretch",
          gap: 2,
        }}
      >
        <Stack
          direction="row"
          sx={{
            justifyContent: "flex-start",
            alignItems: "center",
            alignSelf: "stretch",
            gap: 2,
          }}
        >
          <IconButton
            onClick={() => navigate({ pathname: paths.home, hash: "#collections" })}
            aria-label="Back to collections"
            sx={{
              width: 34,
              height: 34,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: "50%",
              transition: "background 0.3s, color 0.3s, border-color 0.3s",
              "&:hover": {
                backgroundColor: theme.palette.text.primary,
                color: theme.palette.background.default,
                borderColor: theme.palette.text.primary,
              },
            }}
          >
            <WestIcon fontSize="small" />
          </IconButton>

          <Typography variant="h3">{collection?.title ?? ""}</Typography>
        </Stack>

        <Masonry
          columns={{ xs: 1, sm: 2, md: 3, lg: 4 }}
          spacing={2}
          sx={{ width: "100%", m: 0 }}
        >
          {isLoading
            ? SKELETON_HEIGHTS.map((h, i) => (
                <Skeleton
                  key={i}
                  variant="rectangular"
                  sx={{ height: h, borderRadius: 1 }}
                />
              ))
            : photos.map((photo, index) => (
                <Box
                  key={photo._id}
                  onClick={() => setSelectedIndex(index)}
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 1,
                    cursor: "pointer",
                    "& img": {
                      transition: "transform 1.1s cubic-bezier(.16,1,.3,1)",
                    },
                    "&:hover img": { transform: "scale(1.04)" },
                    "&:hover .overlay": { opacity: 1 },
                    "&:hover .overlay-title": { transform: "translateY(0)" },
                  }}
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    style={{ width: "100%", display: "block" }}
                  />

                  <Stack
                    className="overlay"
                    sx={{
                      position: "absolute",
                      inset: 0,
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                      px: 3,
                      opacity: 0,
                      transition: "opacity .45s cubic-bezier(.16,1,.3,1)",
                      bgcolor: "rgba(255, 255, 255, 0.55)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                    }}
                  >
                    <Typography
                      className="overlay-title"
                      variant="h6"
                      sx={{
                        color: "#16171a",
                        fontWeight: 400,
                        letterSpacing: "-0.01em",
                        transform: "translateY(6px)",
                        transition: "transform .45s cubic-bezier(.16,1,.3,1)",
                      }}
                    >
                      {photo.title}
                    </Typography>
                  </Stack>
                </Box>
              ))}
        </Masonry>
      </Stack>

      {selectedPhoto && (
        <PhotoDialog
          photo={selectedPhoto}
          onClose={() => setSelectedIndex(null)}
          onPrev={hasPrev ? () => showPhotoAt(-1) : undefined}
          onNext={hasNext ? () => showPhotoAt(1) : undefined}
        />
      )}
    </>
  );
};
