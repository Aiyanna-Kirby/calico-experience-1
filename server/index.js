const path = require("path");
const express = require("express");
const { sendToSupport } = require("./support");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
  }),
);

app.post("/contact", (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const message = (req.body.message || "").trim();
  const website = (req.body.message || "").trim();

  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      error: "Please fill in your name, email and message.",
    });
  }

  const formLoadedAt = Number(req.body.formLoadedAt);
  const elapsedMs = Date.now() - formLoadedAt;
  const minimumTimeMs = 3000;

  if (
    !Number.isFinite(formLoadedAt) ||
    elapsedMs < minimumTimeMs ||
    formLoadedAt > Date.now()
  ) {
    return res.json({ ok: true });
  }
  if (website) {
    return res.json({ ok: true });
  }

  console.log("Sending to Support"); //Temp addition for testing//
  sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
