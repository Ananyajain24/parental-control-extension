const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const tf = require("@tensorflow/tfjs");
const nsfwjs = require("nsfwjs");
const { createCanvas, loadImage } = require("canvas");
const { pipeline } = require("@xenova/transformers");

const app = express();

app.use(cors());
app.use(express.json());

let nsfwModel;
let classifier;

(async () => {
  console.log("Loading NSFW model...");
  nsfwModel = await nsfwjs.load();
  console.log("NSFW model loaded!");

  console.log("Loading text model...");
  classifier = await pipeline(
    "text-classification",
    "Xenova/distilbert-base-uncased-finetuned-sst-2-english"
  );
  console.log("Text model loaded!");
})();

/* ---------- TEXT ANALYSIS ---------- */
app.post("/analyze", async (req, res) => {
  try {
    const text = req.body.text?.slice(0, 1000) || "";

    console.log("Text received:", text.slice(0,100));

    const result = await classifier(text);

    const score = result[0].score;

    const unsafeWords = ["porn", "xxx", "rape"];

    const hasAdultWord =
    unsafeWords.some(w => text.includes(w));

    res.json({
    block: score > 0.9 && hasAdultWord
});

  } catch {
    res.json({ block: false });
  }
});


/* ---------- IMAGE ANALYSIS ---------- */
app.post("/analyze-images", async (req, res) => {

  const images = req.body.images?.slice(0, 3) || [];
 console.log("Images received:", images);
  for (const url of images) {
    try {
      const img = await loadImage(url);

      const canvas = createCanvas(
        img.width,
        img.height
      );

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const imageTensor =
        tf.browser.fromPixels(canvas);

      const predictions =
      await nsfwModel.classify(imageTensor);

      imageTensor.dispose();



      const pornPrediction =
        predictions.find(p =>
          p.className === "Porn"
        );

      const pornScore =
        pornPrediction?.probability || 0;

      console.log("Porn score:", pornScore);

      if (pornScore > 0.6) {
        return res.json({ block: true });
      }
    } catch (e) {
      console.log("Image failed:", url);
    }
  }

  res.json({ block: false });
});

const logs = [];

app.post("/log", (req, res) => {
  logs.push(req.body);

  console.log("Visited:", req.body.url);

  res.json({ success: true });
});

app.listen(3000, () =>
  console.log("Server running on port 3000")
);
