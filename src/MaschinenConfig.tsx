import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

const MaschinenConfig = () => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Maschinensteuerung
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Button variant="contained">
          Start
        </Button>
      </Container>
    </>
  );
}

export default MaschinenConfig;