import { Box } from "@mui/material";
import { styled } from "@mui/material";

// below syntax used and convenient when using css as a component
const FlexBetween = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
})

export default FlexBetween;
// this allows us to resuse this set of css properties across different areas