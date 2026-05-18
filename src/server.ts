import { app } from "./app";

const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`servidor Express iniciado na porta ${port}`);
});
