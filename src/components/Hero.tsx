import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { profile } from "../data/cv";
import { fonts, shortPhone } from "../theme";
import { ArrowButton, ArrowLink } from "./ArrowButton";

const compactPhone = "@media (max-width: 599px) and (max-height: 820px)";

export function Hero() {
  return (
    <Box
      component="section"
      aria-labelledby="hero-heading"
      sx={{ position: "relative", py: 1 }}
    >
      <Box
        sx={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.35fr) minmax(220px, 0.65fr)" },
          gap: { xs: 2, sm: 3, md: 7 },
          alignItems: "center",
          [shortPhone]: { gap: 2.5 },
        }}
      >
        <Box sx={{ order: { xs: 2, sm: 0 }, textAlign: { xs: "center", sm: "left" } }}>
          {/* One quiet line: who, then what (two centered lines on phones). */}
          <Typography sx={{ mb: 2, fontSize: "0.9rem", color: "text.secondary" }}>
            <Box component="span" sx={{ display: { xs: "block", sm: "inline" }, color: "text.primary", fontWeight: 600 }}>
              {profile.displayName}
            </Box>
            <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
              {" · "}
            </Box>
            {profile.shortRole}
          </Typography>

          <Typography
            id="hero-heading"
            component="h1"
            sx={{
              color: "secondary.main",
              fontFamily: fonts.display,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              lineHeight: 1.12,
              fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.1rem" },
              [shortPhone]: { fontSize: "1.9rem" },
            }}
          >
            I build software that{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              saves teams time.
            </Box>
          </Typography>

          <Typography sx={{ mt: 2, mx: { xs: "auto", sm: 0 }, maxWidth: { xs: 340, sm: 600 }, [compactPhone]: { display: "none" }, color: "text.secondary", lineHeight: 1.65, fontSize: { xs: "0.95rem", md: "1.05rem" } }}>
            {profile.summary}
          </Typography>

          <Stack
            direction="row"
            useFlexGap
            sx={{ mt: { xs: 3.5, sm: 3 }, gap: { xs: 2, sm: 2.5 }, flexWrap: "wrap", alignItems: "center", justifyContent: { xs: "center", sm: "flex-start" } }}
          >
            <ArrowButton href="#contact">Start a Project</ArrowButton>
            <ArrowLink href="#projects">View Case Studies</ArrowLink>
          </Stack>

        </Box>

        <Box
          component="img"
          src="/nstudio-zellige.svg"
          alt=""
          sx={{
            width: { xs: "min(43vw, 23dvh)", sm: "min(34vw, 26dvh)", md: "100%" },
            maxWidth: 430,
            justifySelf: "center",
            "@media (max-height: 550px)": { display: "none" },
          }}
        />
      </Box>
    </Box>
  );
}
